import { projectSchema, serviceSchema, blogPostSchema, type Project, type Service, type BlogPost } from "./types";
import type { Locale } from "@/i18n/config";
import projectsData from "@/content/projects.json";
import servicesData from "@/content/services.json";
import blogData from "@/content/blog.json";

// Projects
export function getAllProjects(): Project[] {
  return projectsData.map((project) => projectSchema.parse(project));
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getProjectCategories(): string[] {
  const categories = new Set(getAllProjects().map((p) => p.category));
  return Array.from(categories);
}

// Services
export function getAllServices(): Service[] {
  return servicesData.map((service) => serviceSchema.parse(service));
}

export function getServiceBySlug(slug: string): Service | undefined {
  return getAllServices().find((s) => s.slug === slug);
}

// Blog Posts
export function getAllBlogPosts(): BlogPost[] {
  return blogData
    .map((post) => blogPostSchema.parse(post))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((p) => p.slug === slug);
}

export function getBlogCategories(): string[] {
  const categories = new Set(getAllBlogPosts().map((p) => p.category));
  return Array.from(categories);
}

// Localized content helper
export function getLocalizedContent<T extends { en: string; tr: string }>(
  content: T,
  locale: Locale
): string {
  return content[locale] || content.en;
}
