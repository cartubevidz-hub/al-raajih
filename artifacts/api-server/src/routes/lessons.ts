import { Router, type IRouter } from "express";
import { clerkClient, getAuth } from "@clerk/express";
import { CreateTeacherInvitationBody, CreateTeacherInvitationResponse } from "@workspace/api-zod";
import { db, lessonsTable } from "@workspace/db";
import { asc, eq } from "drizzle-orm";
import { youtubeId } from "../lib/youtube";

const router: IRouter = Router();
const units = ["Begin here", "Nūn sākinah & tanwīn", "Mīm sākinah", "Madd & completion"];
const output = (row: typeof lessonsTable.$inferSelect) => ({
  id: row.id, title: row.title, unit: row.unit, duration: row.duration,
  url: row.url, status: row.status, updated: row.updatedAt.toISOString(),
});

function isTeacher(user: Awaited<ReturnType<typeof clerkClient.users.getUser>>): boolean {
  const allowed = (process.env.TEACHER_EMAILS ?? "").split(",").map(s => s.trim().toLowerCase()).filter(Boolean);
  return user.publicMetadata.role === "teacher" || user.emailAddresses.some(
    email => email.verification?.status === "verified" && allowed.includes(email.emailAddress.toLowerCase()),
  );
}

router.get("/portal", async (req, res): Promise<void> => {
  res.setHeader("Cache-Control", "no-store");
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Sign in to access the course." }); return; }
  const user = await clerkClient.users.getUser(userId);
  res.json({ destination: isTeacher(user) ? "/teacher" : "/learn" });
});

router.use(["/lessons", "/teacher"], async (req, res, next): Promise<void> => {
  res.setHeader("Cache-Control", "no-store");
  const { userId } = getAuth(req);
  if (!userId) { res.status(401).json({ error: "Sign in to access the course." }); return; }
  if (req.path.startsWith("/teacher")) {
    const user = await clerkClient.users.getUser(userId);
    if (!isTeacher(user)) { res.status(403).json({ error: "This studio is available to course teachers only." }); return; }
  }
  next();
});
router.post("/teacher/invitations", async (req, res): Promise<void> => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : undefined;
  const parsed = CreateTeacherInvitationBody.safeParse({ email });
  if (!parsed.success) {
    req.log.warn("Invalid teacher invitation request");
    res.status(400).json({ error: "Enter a valid email address." });
    return;
  }

  try {
    const invitation = await clerkClient.invitations.createInvitation({
      emailAddress: parsed.data.email,
      notify: true,
      redirectUrl: "/sign-up",
      publicMetadata: { role: "teacher" },
    });
    res.status(201).json(CreateTeacherInvitationResponse.parse({
      email: invitation.emailAddress,
      message: "Invitation sent.",
    }));
  } catch (error) {
    const status = typeof error === "object" && error !== null && "status" in error
      ? Number((error as { status?: unknown }).status)
      : undefined;
    if (status && status >= 400 && status < 500) {
      req.log.warn({ status }, "Clerk rejected a teacher invitation");
      if (status === 429) {
        res.status(429).json({ error: "Too many invitations were sent. Please try again later." });
        return;
      }
      res.status(400).json({ error: "An account or pending invitation may already use this email address." });
      return;
    }
    throw error;
  }
});
router.get("/lessons", async (_req, res): Promise<void> => {
  res.json((await db.select().from(lessonsTable).where(eq(lessonsTable.status, "Published")).orderBy(asc(lessonsTable.id))).map(output));
});
router.get("/teacher/lessons", async (_req, res): Promise<void> => {
  res.json((await db.select().from(lessonsTable).orderBy(asc(lessonsTable.id))).map(output));
});
router.use("/teacher/lessons", (req, res, next) => {
  if (!["POST", "PUT"].includes(req.method)) { next(); return; }
  const body = req.body;
  if (!body || typeof body.title !== "string" || !body.title.trim() || body.title.length > 200
    || !units.includes(body.unit) || !["Draft", "Published"].includes(body.status)
    || typeof body.duration !== "string" || body.duration.length > 20
    || typeof body.url !== "string" || body.url.length > 2048
    || (body.url.trim() && !youtubeId(body.url.trim()))
    || (body.status === "Published" && !youtubeId(body.url.trim()))) {
    res.status(400).json({ error: "Enter a title, a course unit, and a valid YouTube link before publishing. Drafts may have no video." }); return;
  }
  next();
});
const input = (body: Record<string, string>) => ({
  title: body.title.trim(), unit: body.unit, duration: body.duration.trim(),
  url: body.url.trim(), status: body.status, updatedAt: new Date(),
});
router.post("/teacher/lessons", async (req, res): Promise<void> => {
  const [row] = await db.insert(lessonsTable).values(input(req.body)).returning();
  res.status(201).json(output(row));
});
router.put("/teacher/lessons/:id", async (req, res): Promise<void> => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) { res.status(400).json({ error: "Invalid lesson ID." }); return; }
  const [row] = await db.update(lessonsTable).set(input(req.body)).where(eq(lessonsTable.id, id)).returning();
  if (!row) { res.status(404).json({ error: "Lesson not found." }); return; }
  res.json(output(row));
});
router.delete("/teacher/lessons/:id", async (req, res): Promise<void> => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id < 1) { res.status(400).json({ error: "Invalid lesson ID." }); return; }
  const [row] = await db.delete(lessonsTable).where(eq(lessonsTable.id, id)).returning();
  if (!row) { res.status(404).json({ error: "Lesson not found." }); return; }
  res.status(204).end();
});
export default router;