import { z } from "zod";

export const insertProjectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  longDescription: z.string().optional(),
  technologies: z.union([z.string(), z.array(z.string())]).optional(),
  categories: z.union([z.string(), z.array(z.string())]).optional(),
  imageUrl: z.string().url().optional().or(z.literal('')),
  liveUrl: z.string().url().optional().or(z.literal('')),
  githubUrl: z.string().url().optional().or(z.literal('')),
  featured: z.boolean().optional(),
});
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = InsertProject & { id: string };

export const insertBlogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().min(1, "Excerpt is required"),
  imageUrl: z.string().url().optional().or(z.literal('')),
  tags: z.union([z.string(), z.array(z.string())]).optional(),
  readTime: z.number().int().positive().optional(),
  published: z.boolean().optional(),
});
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = InsertBlogPost & { id: string, createdAt: string };

export const insertTestimonialSchema = z.object({
  name: z.string().min(1, "Name is required"),
  position: z.string().min(1, "Position is required"),
  company: z.string().min(1, "Company is required"),
  content: z.string().min(1, "Content is required"),
  rating: z.number().int().min(1).max(5).optional(),
  imageUrl: z.string().url().optional().or(z.literal('')),
  featured: z.boolean().optional(),
});
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = InsertTestimonial & { id: string };

export type Message = {
    id: string;
    name: string;
    email: string;
    subject?: string;
    message: string;
    read: boolean;
    createdAt: string;
}
