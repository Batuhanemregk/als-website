import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getAllProjects, getProjectBySlug, getLocalizedContent } from "@/lib/content";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { ArrowLeft, MapPin, Calendar, Tag } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";

export function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);
  
  if (!project) return { title: "Project Not Found" };

  const title = getLocalizedContent(project.title, locale as Locale);
  const description = getLocalizedContent(project.description, locale as Locale);

  return {
    title,
    description: description.substring(0, 160),
    openGraph: {
      title,
      description: description.substring(0, 160),
      images: [project.images[0]],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  const t = await getTranslations("projects.details");

  if (!project) {
    notFound();
  }

  const title = getLocalizedContent(project.title, locale as Locale);
  const description = getLocalizedContent(project.description, locale as Locale);

  return (
    <>
      {/* Hero Image */}
      <section className="relative h-[60vh] md:h-[70vh]">
        <Image
          src={project.images[0]}
          alt={title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="container mx-auto px-6 md:px-12 pb-12">
            <Badge className="mb-4">{project.category}</Badge>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">
              {title}
            </h1>
            <div className="flex flex-wrap gap-6 text-white/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{project.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                <span>{project.category}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description */}
      <Section className="bg-background">
        <div className="max-w-3xl">
          <Link href="/projects" className="inline-flex items-center gap-2 text-primary mb-8 hover:underline">
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
          <h2 className="text-foreground mb-6">{t("description")}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </Section>

      {/* Gallery */}
      {project.images.length > 1 && (
        <Section className="bg-card">
          <h2 className="text-foreground mb-8">{t("gallery")}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {project.images.slice(1).map((image, index) => (
              <div key={index} className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image}
                  alt={`${title} - Image ${index + 2}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* CTA */}
      <Section className="bg-background text-center">
        <h2 className="text-foreground mb-4">Interested in a similar project?</h2>
        <p className="text-muted-foreground mb-8">Let&apos;s discuss how we can bring your vision to life.</p>
        <Link href="/contact">
          <Button size="lg">Start Your Project</Button>
        </Link>
      </Section>
    </>
  );
}
