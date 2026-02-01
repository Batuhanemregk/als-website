"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";

export function ContactCTA() {
  const t = useTranslations("home.cta");

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-card via-background to-card" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5" />
      <div className="absolute bottom-0 left-0 w-64 h-64 border border-primary/20" />

      <div className="relative container mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-foreground mb-6">{t("title")}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            {t("subtitle")}
          </p>
          <Link href="/contact">
            <Button size="lg">{t("button")}</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
