import { Router, type IRouter } from "express";
import {
  ListAdminUsersResponse,
  UpdateAdminUserBody,
  UpdateAdminUserParams,
  UpdateAdminUserResponse,
  UpdateAdminUserCourseAccessBody,
  UpdateAdminUserCourseAccessParams,
  UpdateAdminUserCourseAccessResponse,
} from "@workspace/api-zod";
import {
  authSessionsTable,
  authTokensTable,
  authUsersTable,
  courseEnrollmentsTable,
  courseTeachersTable,
  db,
  teacherInvitationsTable,
} from "@workspace/db";
import { and, asc, eq, inArray } from "drizzle-orm";
import { getAuthenticatedUser } from "../lib/auth";
import { isCourseId } from "../lib/course-catalog";

const router: IRouter = Router();

function adminUserOutput(
  user: typeof authUsersTable.$inferSelect,
  courseIds: string[] = [],
  teachingCourseIds: string[] = [],
) {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    emailVerifiedAt: user.emailVerifiedAt?.toISOString() ?? null,
    deactivatedAt: user.deactivatedAt?.toISOString() ?? null,
    createdAt: user.createdAt.toISOString(),
    courseIds: courseIds.filter(isCourseId),
    teachingCourseIds: teachingCourseIds.filter(isCourseId),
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
  const userIds = users.map((user) => user.id);
  const [enrollments, teachingAssignments] = userIds.length
    ? await Promise.all([
        db
          .select({ userId: courseEnrollmentsTable.userId, courseId: courseEnrollmentsTable.courseId })
          .from(courseEnrollmentsTable)
          .where(inArray(courseEnrollmentsTable.userId, userIds)),
        db
          .select({ userId: courseTeachersTable.userId, courseId: courseTeachersTable.courseId })
          .from(courseTeachersTable)
          .where(inArray(courseTeachersTable.userId, userIds)),
      ])
    : [[], []];
  const studentCourseIds = new Map<string, string[]>();
  const teacherCourseIds = new Map<string, string[]>();
  for (const assignment of enrollments) {
    studentCourseIds.set(assignment.userId, [...(studentCourseIds.get(assignment.userId) ?? []), assignment.courseId]);
  }
  for (const assignment of teachingAssignments) {
    teacherCourseIds.set(assignment.userId, [...(teacherCourseIds.get(assignment.userId) ?? []), assignment.courseId]);
  }
  response.json(ListAdminUsersResponse.parse(users.map((user) => adminUserOutput(
    user,
    studentCourseIds.get(user.id) ?? (user.courseAccessConfiguredAt ? [] : ["tuhfatul-atfaal"]),
    teacherCourseIds.get(user.id) ?? (user.courseAccessConfiguredAt ? [] : ["tuhfatul-atfaal"]),
  ))));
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
    if (parsedBody.data.role !== undefined && parsedBody.data.role !== current.role) {
      updates.courseAccessConfiguredAt = new Date();
      await transaction.delete(courseEnrollmentsTable).where(eq(courseEnrollmentsTable.userId, current.id));
      await transaction.delete(courseTeachersTable).where(eq(courseTeachersTable.userId, current.id));
    }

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

  response.json(UpdateAdminUserResponse.parse(adminUserOutput(
    result.user,
    result.user.courseAccessConfiguredAt ? [] : ["tuhfatul-atfaal"],
    result.user.courseAccessConfiguredAt ? [] : ["tuhfatul-atfaal"],
  )));
});

router.put("/admin/users/:id/course-access", async (request, response): Promise<void> => {
  const parsedParams = UpdateAdminUserCourseAccessParams.safeParse(request.params);
  const parsedBody = UpdateAdminUserCourseAccessBody.safeParse(request.body);
  if (!parsedParams.success || !parsedBody.success) {
    response.status(400).json({ error: "Choose valid course assignments." });
    return;
  }

  const actor = await getAuthenticatedUser(request);
  if (!actor || actor.role !== "admin") {
    response.status(actor ? 403 : 401).json({ error: "Administrator access is required." });
    return;
  }

  const result = await db.transaction(async (transaction) => {
    const [target] = await transaction
      .select({ id: authUsersTable.id, role: authUsersTable.role })
      .from(authUsersTable)
      .where(eq(authUsersTable.id, parsedParams.data.id))
      .for("update")
      .limit(1);
    if (!target) return { kind: "not_found" as const };
    if (target.role === "admin") return { kind: "protected" as const };

    const courseIds = parsedBody.data.courseIds;
    if (target.role === "student") {
      await transaction.delete(courseEnrollmentsTable).where(eq(courseEnrollmentsTable.userId, target.id));
      if (courseIds.length) {
        await transaction.insert(courseEnrollmentsTable).values(courseIds.map((courseId) => ({
          userId: target.id,
          courseId,
          grantedBy: actor.id,
        })));
      }
    } else {
      await transaction.delete(courseTeachersTable).where(eq(courseTeachersTable.userId, target.id));
      if (courseIds.length) {
        await transaction.insert(courseTeachersTable).values(courseIds.map((courseId) => ({
          userId: target.id,
          courseId,
          assignedBy: actor.id,
        })));
      }
    }

    await transaction.update(authUsersTable)
      .set({ courseAccessConfiguredAt: new Date() })
      .where(eq(authUsersTable.id, target.id));
    return { kind: "updated" as const, courseIds };
  });

  if (result.kind === "not_found") {
    response.status(404).json({ error: "Account not found." });
    return;
  }
  if (result.kind === "protected") {
    response.status(409).json({ error: "Administrator accounts cannot be assigned course access here." });
    return;
  }
  response.json(UpdateAdminUserCourseAccessResponse.parse({ courseIds: result.courseIds }));
});

export default router;