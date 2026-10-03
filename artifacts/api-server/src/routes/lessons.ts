import { Router, type IRouter } from "express";
import { CreateTeacherInvitationBody, CreateTeacherInvitationResponse } from "@workspace/api-zod";
import { authUsersTable, db, lessonsTable, teacherInvitationsTable } from "@workspace/db";
import { and, asc, eq, gt } from "drizzle-orm";
import { youtubeId } from "../lib/youtube";
import { getAuthenticatedUser, hashOpaqueToken, isEmailVerificationBypassed, makeOpaqueToken, normalizeEmail } from "../lib/auth";
import { authRateLimit } from "../middlewares/authRateLimit";
import { escapeHtml, getAppOrigin, sendCourseEmail } from "../lib/course-email";

const router: IRouter = Router();
const units = ["Begin here", "Nūn sākinah & tanwīn", "Mīm sākinah", "Madd & completion"];
const output = (row: typeof lessonsTable.$inferSelect) => ({
  id: row.id, title: row.title, unit: row.unit, duration: row.duration,
  url: row.url, status: row.status, updated: row.updatedAt.toISOString(),
});

router.get("/portal", async (req, res): Promise<void> => {
  res.setHeader("Cache-Control", "no-store");
  const user = await getAuthenticatedUser(req);
  if (!user) { res.status(401).json({ error: "Sign in to access the course." }); return; }
  res.json({ destination: user.role === "admin" ? "/admin" : user.role === "teacher" ? "/teacher" : "/learn" });
});

router.use(["/lessons", "/teacher"], async (req, res, next): Promise<void> => {
  res.setHeader("Cache-Control", "no-store");
  const user = await getAuthenticatedUser(req);
  if (!user) { res.status(401).json({ error: "Sign in to access the course." }); return; }
  if (req.path.startsWith("/teacher") && user.role !== "teacher" && user.role !== "admin") {
    res.status(403).json({ error: "This studio is available to course teachers only." });
    return;
  }
  next();
});
router.post("/teacher/invitations", authRateLimit, async (req, res): Promise<void> => {
  const email = typeof req.body?.email === "string" ? normalizeEmail(req.body.email) : undefined;
  const parsed = CreateTeacherInvitationBody.safeParse({ email });
  if (!parsed.success) {
    req.log.warn("Invalid teacher invitation request");
    res.status(400).json({ error: "Enter a valid email address." });
    return;
  }

  const inviter = await getAuthenticatedUser(req);
  if (!inviter || (inviter.role !== "teacher" && inviter.role !== "admin")) {
    res.status(inviter ? 403 : 401).json({
      error: inviter ? "Teacher or administrator access is required to invite another teacher." : "Sign in to access the course.",
    });
    return;
  }

  const [existingUser] = await db
    .select({ id: authUsersTable.id })
    .from(authUsersTable)
    .where(eq(authUsersTable.email, parsed.data.email))
    .limit(1);
  const now = new Date();
  if (existingUser) {
    res.status(400).json({ error: "An account already uses this email address." });
    return;
  }

  const rawToken = makeOpaqueToken();
  const tokenHash = hashOpaqueToken(rawToken);
  await db.delete(teacherInvitationsTable).where(eq(teacherInvitationsTable.email, parsed.data.email));
  await db.insert(teacherInvitationsTable).values({
    email: parsed.data.email,
    tokenHash,
    invitedBy: inviter.id,
    expiresAt: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
  });

  try {
    const signupUrl = new URL("/sign-up", getAppOrigin(req));
    signupUrl.searchParams.set("token", rawToken);
  if (isEmailVerificationBypassed()) {
    res.status(201).json(CreateTeacherInvitationResponse.parse({
      email: parsed.data.email,
      message: `No email was sent in development. Share this teacher invitation link (valid for 7 days): ${signupUrl.toString()}`,
    }));
    return;
  }
    const safeUrl = escapeHtml(signupUrl.toString());
    await sendCourseEmail({
      to: parsed.data.email,
      subject: "You’re invited to teach with Al-Raajih Institute",
      text: `A teacher has invited you to join the Tuhfatul Atfaal course as a teacher.\n\nAccept your invitation within 7 days:\n${signupUrl.toString()}\n`,
      html: `<p>A teacher has invited you to join the Tuhfatul Atfaal course as a teacher.</p><p><a href="${safeUrl}">Accept your teacher invitation</a></p><p>This invitation expires in 7 days.</p>`,
    });
    res.status(201).json(CreateTeacherInvitationResponse.parse({
      email: parsed.data.email,
      message: "Invitation sent.",
    }));
  } catch (error) {
    await db.delete(teacherInvitationsTable).where(and(
      eq(teacherInvitationsTable.tokenHash, tokenHash),
      gt(teacherInvitationsTable.expiresAt, new Date()),
    ));
    req.log.warn({ err: error }, "Could not send a teacher invitation");
    res.status(503).json({ error: "The invitation email could not be sent. Please try again." });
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