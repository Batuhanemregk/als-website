"use client";

import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import { Section, SectionHeader } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";
import { Building2, HardHat, Armchair, Palette, TreePine } from "lucide-react";
import type { Locale } from "@/i18n/config";

const services = [
  {
    icon: Building2,
    slug: "mimarlik-hizmetlerimiz",
    title: { en: "Architecture Services", tr: "Mimarlık Hizmetlerimiz" },
    description: {
      en: "We rebuild the future in architecture and engineering.",
      tr: "Mimarlık ve Mühendislikte Geleceği Yeniden İnşa Ediyoruz.",
    },
  },
  {
    icon: HardHat,
    slug: "muhendislik-hizmetlerimiz",
    title: { en: "Engineering Services", tr: "Mühendislik Hizmetlerimiz" },
    description: {
      en: "Your strong solution partner in Industrial Infrastructure.",
      tr: "Endüstriyel Altyapıda Güçlü Çözüm Ortağınız.",
    },
  },
  {
    icon: Armchair,
    slug: "mobilya-hizmetlerimiz",
    title: { en: "Furniture Services", tr: "Mobilya Hizmetlerimiz" },
    description: {
      en: "Custom furniture design and manufacturing.",
      tr: "Özel mobilya tasarım ve imalatı.",
    },
  },
  {
    icon: Palette,
    slug: "ic-dis-dekorasyon-hizmetlerimiz",
    title: { en: "Interior & Exterior Decoration", tr: "İç ve Dış Dekorasyon" },
    description: {
      en: "Beautiful decoration solutions for your spaces.",
      tr: "Mekanlarınız için güzel dekorasyon çözümleri.",
    },
  },
  {
    icon: TreePine,
    slug: "peyzaj-cevre-duzenleme",
    title: { en: "Landscape Design", tr: "Peyzaj ve Çevre Düzenleme" },
    description: {
      en: "Reliable partner in landscape design and implementation.",
      tr: "Peyzaj tasarım ve uygulamada güvenilir çözüm ortağınız.",
    },
  },
];

export function ServicesGrid() {
  const t = useTranslations("home.services");
  const locale = useLocale() as Locale;

  return (
    <Section className="bg-card">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(({ icon: Icon, slug, title, description }, index) => (
          <motion.div
            key={slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/services/${slug}`}>
              <Card className="h-full group cursor-pointer">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                    <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-serif font-medium text-foreground mb-3">
                    {title[locale]}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {description[locale]}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link href="/services">
          <Button variant="outline" size="lg">
            {t("viewAll")}
          </Button>
        </Link>
      </div>
    </Section>
  );
}
