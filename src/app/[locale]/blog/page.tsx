import { setRequestLocale, getTranslations } from "next-intl/server";
import { getAllBlogPosts, getLocalizedContent } from "@/lib/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import { Calendar, ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");

  const posts = getAllBlogPosts();

  return (
    <Section className="pt-32 bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group block h-full">
            <Card className="h-full overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt={getLocalizedContent(post.title, locale as Locale)}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <Calendar className="w-3 h-3" />
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString(locale, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <h3 className="text-lg font-serif font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                  {getLocalizedContent(post.title, locale as Locale)}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {getLocalizedContent(post.excerpt, locale as Locale)}
                </p>
                <div className="mt-4 flex items-center gap-2 text-primary text-sm">
                  <span>{t("readMore")}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
