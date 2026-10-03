import { Router, type IRouter } from "express";
import {
  ListAdminUsersResponse,
  UpdateAdminUserBody,
  UpdateAdminUserParams,
  UpdateAdminUserResponse,
} from "@workspace/api-zod";
import { authSessionsTable, authTokensTable, authUsersTable, db, teacherInvitationsTable } from "@workspace/db";
import { and, asc, eq } from "drizzle-orm";
import { getAuthenticatedUser } from "../lib/auth";

const router: IRouter = Router();

function adminUserOutput(user: typeof authUsersTable.$inferSelect) {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    emailVerifiedAt: user.emailVerifiedAt?.toISOString() ?? null,
    deactivatedAt: user.deactivatedAt?.toISOString() ?? null,
    createdAt: user.createdAt.toISOString(),
  };
}

router.use("/admin", async (request, response, next): Promise<void> => {
  response.setHeader("Cache-Control", "no-store");
  const user = await getAuthenticatedUser(request);
  if (!user) {
    response.status(401).json({ error: "Sign in to access the course." });
    return;
  }
  if (user.role !== "admin") {
    response.status(403).json({ error: "Administrator access is required." });
    return;
  }
  next();
});

router.get("/admin/users", async (_request, response): Promise<void> => {
  const users = await db
    .select()
    .from(authUsersTable)
    .orderBy(asc(authUsersTable.fullName), asc(authUsersTable.email));
  response.json(ListAdminUsersResponse.parse(users.map(adminUserOutput)));
});

router.patch("/admin/users/:id", async (request, response): Promise<void> => {
  const parsedParams = UpdateAdminUserParams.safeParse(request.params);
  if (!parsedParams.success) {
    response.status(400).json({ error: "Invalid account ID." });
    return;
  }

  const parsedBody = UpdateAdminUserBody.safeParse(request.body);
  if (!parsedBody.success || Object.keys(parsedBody.data ?? {}).length === 0) {
    response.status(400).json({ error: "Choose a role or account status change." });
    return;
  }

  const result = await db.transaction(async (transaction) => {
    const [current] = await transaction
      .select()
      .from(authUsersTable)
      .where(eq(authUsersTable.id, parsedParams.data.id))
      .for("update")
      .limit(1);

    if (!current) return { kind: "not_found" as const };
    if (current.role === "admin") return { kind: "protected" as const };

    const updates: Partial<typeof authUsersTable.$inferInsert> = {};
    if (parsedBody.data.role !== undefined) updates.role = parsedBody.data.role;
    if (parsedBody.data.isActive === true) updates.deactivatedAt = null;
    if (parsedBody.data.isActive === false) updates.deactivatedAt = current.deactivatedAt ?? new Date();

    const [updated] = await transaction
      .update(authUsersTable)
      .set(updates)
      .where(eq(authUsersTable.id, current.id))
      .returning();

    if (parsedBody.data.isActive === false) {
      await transaction.delete(authSessionsTable).where(eq(authSessionsTable.userId, current.id));
      await transaction.delete(authTokensTable).where(eq(authTokensTable.userId, current.id));
      await transaction.delete(teacherInvitationsTable).where(eq(teacherInvitationsTable.invitedBy, current.id));
    } else if (current.role === "teacher" && parsedBody.data.role === "student") {
      await transaction.delete(teacherInvitationsTable).where(eq(teacherInvitationsTable.invitedBy, current.id));
    }

    return updated ? { kind: "updated" as const, user: updated } : { kind: "not_found" as const };
  });

  if (result.kind === "not_found") {
    response.status(404).json({ error: "Account not found." });
    return;
  }
  if (result.kind === "protected") {
    response.status(409).json({ error: "Administrator accounts cannot be changed here." });
    return;
  }

  response.json(UpdateAdminUserResponse.parse(adminUserOutput(result.user)));
});

export default router;