import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { ServicesGrid } from "@/components/sections/services-grid";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { References } from "@/components/sections/references";
import { Certificates } from "@/components/sections/certificates";
import { BlogPreview } from "@/components/sections/blog-preview";
import { ContactCTA } from "@/components/sections/contact-cta";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Intro />
      <ServicesGrid />
      <ProcessTimeline />
      <FeaturedProjects />
      <References />
      <Certificates />
      <BlogPreview />
      <ContactCTA />
    </>
  );
}
