import { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getAllProjects, getAllServices, getAllBlogPosts } from "@/lib/content";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alsstudio.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllProjects();
  const services = getAllServices();
  const blogPosts = getAllBlogPosts();

  const staticPages = [
    "",
    "/corporate/about",
    "/corporate/team",
    "/corporate/references",
    "/corporate/certificates",
    "/corporate/gallery",
    "/services",
    "/projects",
    "/blog",
    "/contact",
  ];

  const routes: MetadataRoute.Sitemap = [];

  // Add static pages for each locale
  for (const locale of locales) {
    for (const page of staticPages) {
      routes.push({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: page === "" ? 1 : 0.8,
      });
    }

    // Add project pages
    for (const project of projects) {
      routes.push({
        url: `${baseUrl}/${locale}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }

    // Add service pages
    for (const service of services) {
      routes.push({
        url: `${baseUrl}/${locale}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }

    // Add blog pages
    for (const post of blogPosts) {
      routes.push({
        url: `${baseUrl}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }
  }

  return routes;
}
