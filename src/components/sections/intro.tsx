"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Section, SectionHeader } from "@/components/ui/section";
import Image from "next/image";

export function Intro() {
  const t = useTranslations("home.intro");

  return (
    <Section className="bg-background">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary text-sm uppercase tracking-[0.3em] mb-4 block">
            {t("tagline")}
          </span>
          <h2 className="text-foreground mb-6">{t("title")}</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t("description")}
          </p>
          <div className="mt-8 grid grid-cols-3 gap-8">
            <div>
              <span className="text-4xl font-serif font-bold text-primary">{t("stats.years")}</span>
              <p className="text-sm text-muted-foreground mt-2">{t("stats.yearsLabel")}</p>
            </div>
            <div>
              <span className="text-4xl font-serif font-bold text-primary">{t("stats.projects")}</span>
              <p className="text-sm text-muted-foreground mt-2">{t("stats.projectsLabel")}</p>
            </div>
            <div>
              <span className="text-4xl font-serif font-bold text-primary">{t("stats.clients")}</span>
              <p className="text-sm text-muted-foreground mt-2">{t("stats.clientsLabel")}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
              alt="ALS Group Office"
              fill
              className="object-cover"
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-primary z-[-1]" />
        </motion.div>
      </div>
    </Section>
  );
}
