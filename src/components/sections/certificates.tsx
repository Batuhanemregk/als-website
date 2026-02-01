"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Section, SectionHeader } from "@/components/ui/section";
import { Award } from "lucide-react";

// Sample certificates
const certificates = [
  { title: "ISO 9001:2015", description: "Quality Management System" },
  { title: "LEED Gold", description: "Leadership in Energy and Environmental Design" },
  { title: "Architecture Excellence", description: "Turkish Architecture Award 2023" },
  { title: "Green Building", description: "Sustainable Building Certification" },
];

export function Certificates() {
  const t = useTranslations("home.certificates");

  return (
    <Section className="bg-card">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {certificates.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="text-center p-6 border border-border hover:border-primary/50 transition-colors duration-300"
          >
            <div className="w-12 h-12 mx-auto bg-primary/10 flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-serif font-medium text-foreground mb-2">
              {cert.title}
            </h3>
            <p className="text-sm text-muted-foreground">{cert.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
