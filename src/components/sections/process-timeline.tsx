"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Section, SectionHeader } from "@/components/ui/section";
import { Lightbulb, ClipboardList, Hammer } from "lucide-react";

const steps = [
  { icon: Lightbulb, key: "consultation", number: "01" },
  { icon: ClipboardList, key: "design", number: "02" },
  { icon: Hammer, key: "development", number: "03" },
];

export function ProcessTimeline() {
  const t = useTranslations("home.process");

  return (
    <Section className="bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="relative">
        {/* Timeline Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-1/2" />

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map(({ icon: Icon, key, number }, index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Number Badge */}
              <div className="relative z-10 mb-6">
                <div className="w-16 h-16 mx-auto bg-card border border-border flex items-center justify-center relative">
                  <Icon className="w-7 h-7 text-primary" />
                  <span className="absolute -top-3 -right-3 w-8 h-8 bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {number}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-serif font-medium text-foreground mb-3">
                {t(`steps.${key}.title`)}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t(`steps.${key}.description`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
