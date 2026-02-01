import { setRequestLocale, getTranslations } from "next-intl/server";
import { getAllServices, getLocalizedContent } from "@/lib/content";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { Building2, Palette, TreePine, Ruler, Lightbulb, HardHat, ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Palette,
  TreePine,
  Ruler,
  Lightbulb,
  HardHat,
};

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");

  const services = getAllServices();

  return (
    <Section className="pt-32 bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => {
          const Icon = iconMap[service.icon] || Building2;
          return (
            <Link key={service.slug} href={`/services/${service.slug}`} className="group">
              <Card className="h-full">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                    <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-serif font-medium text-foreground mb-3 group-hover:text-primary transition-colors">
                    {getLocalizedContent(service.title, locale as Locale)}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                    {getLocalizedContent(service.description, locale as Locale)}
                  </p>
                  <div className="flex items-center gap-2 text-primary text-sm">
                    <span>{t("learnMore")}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
