import { setRequestLocale } from "next-intl/server";
import { getAllProjects, getProjectCategories } from "@/lib/content";
import { ProjectsGrid } from "@/components/sections/projects-grid";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const projects = getAllProjects();
  const categories = getProjectCategories();

  return <ProjectsGrid projects={projects} categories={categories} />;
}
