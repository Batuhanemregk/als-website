import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getAllServices, getServiceBySlug, getLocalizedContent } from "@/lib/content";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { ArrowLeft, Check, Building2, Palette, TreePine, Ruler, Lightbulb, HardHat } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Metadata } from "next";

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Palette,
  TreePine,
  Ruler,
  Lightbulb,
  HardHat,
};

export function generateStaticParams() {
  const services = getAllServices();
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getServiceBySlug(slug);
  
  if (!service) return { title: "Service Not Found" };

  const title = getLocalizedContent(service.title, locale as Locale);
  const description = getLocalizedContent(service.description, locale as Locale);

  return {
    title,
    description: description.substring(0, 160),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const title = getLocalizedContent(service.title, locale as Locale);
  const description = getLocalizedContent(service.description, locale as Locale);
  const Icon = iconMap[service.icon] || Building2;

  return (
    <Section className="pt-32 bg-background">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-primary mb-8 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </Link>

        <div className="flex items-start gap-6 mb-8">
          <div className="w-16 h-16 bg-primary/10 flex items-center justify-center shrink-0">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-foreground">{title}</h1>
          </div>
        </div>

        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          {description}
        </p>

        <div className="bg-card border border-border p-8 mb-12">
          <h2 className="text-xl font-serif font-medium text-foreground mb-6">
            What We Offer
          </h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  {getLocalizedContent(feature, locale as Locale)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-serif font-medium text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground mb-6">
            Let&apos;s discuss how our {title.toLowerCase()} services can help you.
          </p>
          <Link href="/contact">
            <Button size="lg">Contact Us</Button>
          </Link>
        </div>
      </div>
    </Section>
  );
}
