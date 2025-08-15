import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  description: text("description").notNull(),
  longDescription: text("long_description"),
  technologies: text("technologies").array(),
  categories: text("categories").array(),
  imageUrl: varchar("image_url", { length: 256 }),
  liveUrl: varchar("live_url", { length: 256 }),
  githubUrl: varchar("github_url", { length: 256 }),
  featured: boolean("featured").default(false),
});

export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  content: text("content").notNull(),
  excerpt: text("excerpt").notNull(),
  imageUrl: varchar("image_url", { length: 256 }),
  tags: text("tags").array(),
  readTime: integer("read_time"),
  published: boolean("published").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 256 }).notNull(),
  position: varchar("position", { length: 256 }).notNull(),
  company: varchar("company", { length: 256 }).notNull(),
  content: text("content").notNull(),
  rating: integer("rating").default(5),
  imageUrl: varchar("image_url", { length: 256 }),
  featured: boolean("featured").default(false),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 256 }).notNull(),
  email: varchar("email", { length: 256 }).notNull(),
  subject: text("subject"),
  message: text("message").notNull(),
  read: boolean("read").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});