"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

// Sample featured projects data
const featuredProjects = [
  {
    slug: "azure-tower",
    title: "Azure Tower",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    location: "Istanbul",
    year: 2024,
  },
  {
    slug: "villa-serene",
    title: "Villa Serene",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    location: "Bodrum",
    year: 2023,
  },
  {
    slug: "eco-park-plaza",
    title: "Eco Park Plaza",
    category: "Mixed Use",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    location: "Ankara",
    year: 2023,
  },
];

export function FeaturedProjects() {
  const t = useTranslations("home.projects");

  return (
    <Section className="bg-card">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredProjects.map((project, index) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/projects/${project.slug}`} className="group block">
              <div className="relative overflow-hidden aspect-[4/5]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge>{project.category}</Badge>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-serif font-medium text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-white/70 text-sm">
                    {project.location} • {project.year}
                  </p>

                  {/* Arrow on hover */}
                  <div className="mt-4 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm uppercase tracking-wider">View Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link href="/projects">
          <Button variant="outline" size="lg">
            {t("viewAll")}
          </Button>
        </Link>
      </div>
    </Section>
  );
}
