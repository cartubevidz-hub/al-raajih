import { randomUUID } from "node:crypto";
import { ReplitConnectors } from "@replit/connectors-sdk";
import { logger } from "./logger";

type CourseEmail = {
  to: string;
  subject: string;
  text: string;
  html: string;
};

const connectors = new ReplitConnectors();

function safeMimeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function base64MimeBody(value: string): string {
  return Buffer.from(value, "utf8")
    .toString("base64")
    .replace(/.{1,76}/g, "$&\r\n")
    .trimEnd();
}

export async function sendPasswordResetEmail(message: CourseEmail): Promise<void> {
  const boundary = `al-raajih-${randomUUID()}`;
  const rawMessage = [
    `To: ${safeMimeHeader(message.to)}`,
    `Subject: ${safeMimeHeader(message.subject)}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    base64MimeBody(message.text),
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    base64MimeBody(message.html),
    `--${boundary}--`,
    "",
  ].join("\r\n");

  const response = await connectors.proxy("google-mail", "/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      raw: Buffer.from(rawMessage, "utf8").toString("base64url"),
    }),
  });

  if (!response.ok) {
    logger.warn({
      statusCode: response.status,
    }, "Course password reset email delivery failed");
    throw new Error("Email delivery failed.");
  }
}

export async function sendCourseEmail(message: CourseEmail): Promise<void> {
  const from = process.env.RESEND_FROM_EMAIL;
  if (!from) {
    throw new Error("RESEND_FROM_EMAIL is not configured.");
  }

  const response = await connectors.proxy("resend", "/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [message.to],
      subject: message.subject,
      text: message.text,
      html: message.html,
    }),
  });

  if (!response.ok) {
    const payload: unknown = await response.clone().json().catch(() => null);
    const details = typeof payload === "object" && payload !== null
      ? payload as Record<string, unknown>
      : {};
    const safeDetail = (value: unknown): string | undefined => {
      if (typeof value !== "string") return undefined;
      return value
        .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted email]")
        .slice(0, 300);
    };
    logger.warn({
      statusCode: response.status,
      providerErrorName: safeDetail(details.name),
      providerErrorCode: safeDetail(details.code),
      providerMessage: safeDetail(details.message),
    }, "Course account email delivery failed");
    throw new Error("Email delivery failed.");
  }
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function getAppOrigin(request: {
  get(name: string): string | undefined;
  protocol: string;
}): string {
  const origin = request.get("origin");
  const forwardedHost = request.get("x-forwarded-host")?.split(",")[0]?.trim();
  const requestHost = forwardedHost ?? request.get("host");

  if (origin) {
    const parsedOrigin = new URL(origin);
    if (parsedOrigin.protocol !== "https:" && parsedOrigin.protocol !== "http:") {
      throw new Error("Invalid request origin.");
    }
    if (requestHost && parsedOrigin.host.toLowerCase() !== requestHost.toLowerCase()) {
      throw new Error("Request origin does not match this app.");
    }
    return parsedOrigin.origin;
  }

  if (!requestHost) {
    throw new Error("Could not determine the application host.");
  }
  const forwardedProtocol = request.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const protocol = forwardedProtocol === "https" ? "https" : request.protocol;
  return `${protocol}://${requestHost}`;
}