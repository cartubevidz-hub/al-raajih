import { Readable } from "node:stream";
import { desc, eq } from "drizzle-orm";
import {
  CreateCourseResourceBody,
  CreateCourseResourceResponse,
  DeleteCourseResourceParams,
  GetCourseResourceFileParams,
  ListCourseResourcesResponse,
  RequestCourseResourceUploadUrlBody,
  RequestCourseResourceUploadUrlResponse,
} from "@workspace/api-zod";
import {
  authUsersTable,
  courseResourcesTable,
  db,
} from "@workspace/db";
import { Router, type IRouter } from "express";
import { getAuthenticatedUser } from "../lib/auth";
import { ObjectNotFoundError, ObjectStorageService } from "../lib/objectStorage";

const router: IRouter = Router();
const objectStorage = new ObjectStorageService();
const MAX_RESOURCE_SIZE = 50 * 1024 * 1024;

const mimeTypesByExtension: Record<string, string> = {
  ".pdf": "application/pdf",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".xls": "application/vnd.ms-excel",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

function isTeacherOrAdmin(role: string): boolean {
  return role === "teacher" || role === "admin";
}

function safeFileName(fileName: string): string {
  return fileName
    .split(/[\\/]/)
    .pop()
    ?.replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .slice(0, 255) ?? "";
}

function fileContentType(fileName: string): string | null {
  const extension = fileName.toLowerCase().match(/\.[^.]+$/)?.[0] ?? "";
  return mimeTypesByExtension[extension] ?? null;
}

function resourceOutput(row: {
  id: number;
  title: string;
  description: string;
  fileName: string;
  contentType: string;
  size: number;
  createdAt: Date;
  uploaderName: string;
}) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    fileName: row.fileName,
    contentType: row.contentType,
    size: row.size,
    createdAt: row.createdAt.toISOString(),
    uploaderName: row.uploaderName,
  };
}

router.post("/resources/upload-url", async (req, res): Promise<void> => {
  res.setHeader("Cache-Control", "no-store");
  const user = await getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: "Sign in to upload course resources." });
    return;
  }
  if (!isTeacherOrAdmin(user.role)) {
    res.status(403).json({ error: "Teacher or administrator access is required to upload resources." });
    return;
  }

  const parsed = RequestCourseResourceUploadUrlBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Choose a supported file under 50 MB." });
    return;
  }

  const fileName = safeFileName(parsed.data.fileName);
  const contentType = fileContentType(fileName);
  if (!fileName || !contentType) {
    res.status(400).json({ error: "Use a PDF, PowerPoint, Word, Excel, PNG, JPG, or WebP file." });
    return;
  }
  if (parsed.data.size > MAX_RESOURCE_SIZE) {
    res.status(413).json({ error: "Files must be 50 MB or smaller." });
    return;
  }

  try {
    const uploadURL = await objectStorage.getObjectEntityUploadURL();
    const objectPath = objectStorage.normalizeObjectEntityPath(uploadURL);
    res.json(RequestCourseResourceUploadUrlResponse.parse({
      uploadURL,
      objectPath,
      fileName,
      size: parsed.data.size,
      contentType,
    }));
  } catch (error) {
    req.log.error({ err: error }, "Could not prepare course resource upload");
    res.status(500).json({ error: "Could not prepare the upload. Please try again." });
  }
});

router.get("/resources", async (req, res): Promise<void> => {
  res.setHeader("Cache-Control", "no-store");
  const user = await getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: "Sign in to access course resources." });
    return;
  }

  const rows = await db
    .select({
      id: courseResourcesTable.id,
      title: courseResourcesTable.title,
      description: courseResourcesTable.description,
      fileName: courseResourcesTable.fileName,
      contentType: courseResourcesTable.contentType,
      size: courseResourcesTable.size,
      createdAt: courseResourcesTable.createdAt,
      uploaderName: authUsersTable.fullName,
    })
    .from(courseResourcesTable)
    .innerJoin(authUsersTable, eq(courseResourcesTable.uploadedBy, authUsersTable.id))
    .orderBy(desc(courseResourcesTable.createdAt), desc(courseResourcesTable.id));

  res.json(ListCourseResourcesResponse.parse(rows.map(resourceOutput)));
});

router.post("/teacher/resources", async (req, res): Promise<void> => {
  res.setHeader("Cache-Control", "no-store");
  const user = await getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: "Sign in to manage course resources." });
    return;
  }
  if (!isTeacherOrAdmin(user.role)) {
    res.status(403).json({ error: "Teacher or administrator access is required to add resources." });
    return;
  }

  const parsed = CreateCourseResourceBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Complete the resource title and upload details." });
    return;
  }

  const title = parsed.data.title.trim();
  const fileName = safeFileName(parsed.data.fileName);
  const contentType = fileContentType(fileName);
  const objectPath = parsed.data.objectPath;
  if (!title || !fileName || !contentType || !/^\/objects\/uploads\/[0-9a-f-]{36}$/i.test(objectPath)) {
    res.status(400).json({ error: "The resource details or upload path are invalid." });
    return;
  }

  try {
    const file = await objectStorage.getObjectEntityFile(objectPath);
    const [metadata] = await file.getMetadata();
    const actualSize = Number(metadata.size);
    if (actualSize !== parsed.data.size || actualSize < 1 || actualSize > MAX_RESOURCE_SIZE) {
      res.status(400).json({ error: "The uploaded file does not match the selected file." });
      return;
    }
    if (metadata.contentType && metadata.contentType !== contentType) {
      res.status(400).json({ error: "The uploaded file type could not be verified." });
      return;
    }

    const [created] = await db
      .insert(courseResourcesTable)
      .values({
        title,
        description: parsed.data.description.trim(),
        fileName,
        contentType,
        size: actualSize,
        objectPath,
        uploadedBy: user.id,
      })
      .returning();

    res.status(201).json(CreateCourseResourceResponse.parse(resourceOutput({
      ...created,
      uploaderName: user.fullName,
    })));
  } catch (error) {
    if (error instanceof ObjectNotFoundError) {
      res.status(400).json({ error: "The uploaded file was not found. Please try the upload again." });
      return;
    }
    req.log.error({ err: error }, "Could not save course resource");
    res.status(500).json({ error: "Could not add this resource. Please try again." });
  }
});

router.delete("/teacher/resources/:id", async (req, res): Promise<void> => {
  res.setHeader("Cache-Control", "no-store");
  const user = await getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: "Sign in to manage course resources." });
    return;
  }
  if (!isTeacherOrAdmin(user.role)) {
    res.status(403).json({ error: "Teacher or administrator access is required to remove resources." });
    return;
  }

  const params = DeleteCourseResourceParams.safeParse(req.params);
  if (!params.success) {
    res.status(404).json({ error: "Course resource not found." });
    return;
  }

  const [resource] = await db
    .select({ id: courseResourcesTable.id, objectPath: courseResourcesTable.objectPath })
    .from(courseResourcesTable)
    .where(eq(courseResourcesTable.id, params.data.id))
    .limit(1);
  if (!resource) {
    res.status(404).json({ error: "Course resource not found." });
    return;
  }

  try {
    await objectStorage.deleteObjectEntityFile(resource.objectPath);
    await db.delete(courseResourcesTable).where(eq(courseResourcesTable.id, resource.id));
    res.status(204).end();
  } catch (error) {
    if (error instanceof ObjectNotFoundError) {
      try {
        await db.delete(courseResourcesTable).where(eq(courseResourcesTable.id, resource.id));
        res.status(204).end();
      } catch (databaseError) {
        req.log.error({ err: databaseError, resourceId: resource.id }, "Could not remove stale course resource record");
        res.status(500).json({ error: "Could not remove this resource. Please try again." });
      }
      return;
    }
    req.log.error({ err: error, resourceId: resource.id }, "Could not remove course resource");
    res.status(500).json({ error: "Could not remove this resource. Please try again." });
  }
});

router.get("/resources/:id/file", async (req, res): Promise<void> => {
  res.setHeader("Cache-Control", "private, no-store");
  const user = await getAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: "Sign in to access course resources." });
    return;
  }

  const params = GetCourseResourceFileParams.safeParse(req.params);
  if (!params.success) {
    res.status(404).json({ error: "Course resource not found." });
    return;
  }

  const [resource] = await db
    .select({
      objectPath: courseResourcesTable.objectPath,
      fileName: courseResourcesTable.fileName,
      contentType: courseResourcesTable.contentType,
    })
    .from(courseResourcesTable)
    .where(eq(courseResourcesTable.id, params.data.id))
    .limit(1);
  if (!resource) {
    res.status(404).json({ error: "Course resource not found." });
    return;
  }

  try {
    const file = await objectStorage.getObjectEntityFile(resource.objectPath);
    const response = await objectStorage.downloadObject(file, 300);
    res.status(response.status);
    response.headers.forEach((value, key) => res.setHeader(key, value));
    res.setHeader("Content-Type", resource.contentType);
    res.setHeader("X-Content-Type-Options", "nosniff");
    const asciiName = resource.fileName.replace(/["\\\r\n]/g, "_").replace(/[^\x20-\x7e]/g, "_");
    res.setHeader(
      "Content-Disposition",
      `inline; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(resource.fileName)}`,
    );

    if (response.body) {
      Readable.fromWeb(response.body as ReadableStream<Uint8Array>).pipe(res);
    } else {
      res.end();
    }
  } catch (error) {
    if (error instanceof ObjectNotFoundError) {
      res.status(404).json({ error: "Course resource file not found." });
      return;
    }
    req.log.error({ err: error }, "Could not serve course resource file");
    res.status(500).json({ error: "Could not open this resource. Please try again." });
  }
});

export default router;
