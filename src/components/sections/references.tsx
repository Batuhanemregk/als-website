"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Section, SectionHeader } from "@/components/ui/section";
import Image from "next/image";

// Sample references/clients
const references = [
  { name: "Company A", logo: "/assets/logos/placeholder.svg" },
  { name: "Company B", logo: "/assets/logos/placeholder.svg" },
  { name: "Company C", logo: "/assets/logos/placeholder.svg" },
  { name: "Company D", logo: "/assets/logos/placeholder.svg" },
  { name: "Company E", logo: "/assets/logos/placeholder.svg" },
  { name: "Company F", logo: "/assets/logos/placeholder.svg" },
];

export function References() {
  const t = useTranslations("home.references");

  return (
    <Section className="bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
        {references.map((ref, index) => (
          <motion.div
            key={ref.name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300"
          >
            <div className="w-full h-12 bg-muted/50 flex items-center justify-center text-muted-foreground text-sm font-medium">
              {ref.name}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
