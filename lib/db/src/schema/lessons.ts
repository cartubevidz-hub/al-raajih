import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const lessonsTable = pgTable("course_lessons", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  unit: text("unit").notNull(),
  duration: text("duration").notNull().default(""),
  url: text("url").notNull().default(""),
  status: text("status").notNull().default("Draft"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});