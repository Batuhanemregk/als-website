import { z } from "zod";
import type { Locale } from "@/i18n/config";

// Localized string type
export type LocalizedString = Record<Locale, string>;

// Project schema
export const projectSchema = z.object({
  slug: z.string(),
  title: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  category: z.string(),
  description: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  images: z.array(z.string()).min(1),
  year: z.number(),
  location: z.string(),
  featured: z.boolean().optional().default(false),
});

export type Project = z.infer<typeof projectSchema>;

// Service schema
export const serviceSchema = z.object({
  slug: z.string(),
  title: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  description: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  icon: z.string(),
  features: z.array(
    z.object({
      en: z.string(),
      tr: z.string(),
    })
  ),
});

export type Service = z.infer<typeof serviceSchema>;

// Blog post metadata schema
export const blogPostSchema = z.object({
  slug: z.string(),
  title: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  excerpt: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  content: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  image: z.string(),
  date: z.string(),
  author: z.string(),
  category: z.string(),
});

export type BlogPost = z.infer<typeof blogPostSchema>;

// Team member schema
export const teamMemberSchema = z.object({
  name: z.string(),
  role: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  image: z.string(),
  bio: z.object({
    en: z.string(),
    tr: z.string(),
  }),
  linkedin: z.string().optional(),
});

export type TeamMember = z.infer<typeof teamMemberSchema>;

// Contact form schema
export const contactFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  honeypot: z.string().max(0), // Honeypot field - must be empty
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
