"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";

// Sample blog posts
const blogPosts = [
  {
    slug: "future-sustainable-architecture",
    title: "The Future of Sustainable Architecture",
    excerpt: "Exploring innovative approaches to eco-friendly building design and materials.",
    image: "https://images.unsplash.com/photo-1518005068251-37900150dfca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    date: "2024-01-15",
    author: "Ahmet Yılmaz",
  },
  {
    slug: "minimalism-luxury-design",
    title: "Minimalism in Luxury Design",
    excerpt: "How less can be more in creating sophisticated living spaces.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    date: "2024-01-10",
    author: "Elif Kaya",
  },
  {
    slug: "lighting-transforms-spaces",
    title: "How Lighting Transforms Spaces",
    excerpt: "The art and science of architectural lighting design.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    date: "2024-01-05",
    author: "Mehmet Demir",
  },
];

export function BlogPreview() {
  const t = useTranslations("home.blog");

  return (
    <Section className="bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post, index) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/blog/${post.slug}`} className="group block h-full">
              <Card className="h-full overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <Calendar className="w-3 h-3" />
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <h3 className="text-lg font-serif font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-primary text-sm">
                    <span>{t("readMore")}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link href="/blog">
          <Button variant="outline" size="lg">
            {t("viewAll")}
          </Button>
        </Link>
      </div>
    </Section>
  );
}
