import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section, SectionHeader } from "@/components/ui/section";
import { Award } from "lucide-react";

const certificates = [
  { title: "ISO 9001:2015", description: "Quality Management System" },
  { title: "ISO 14001", description: "Environmental Management" },
  { title: "LEED Gold", description: "Leadership in Energy and Environmental Design" },
  { title: "WELL Building", description: "Health-First Building Standard" },
  { title: "Architecture Award 2023", description: "Turkish Chamber of Architects" },
  { title: "Design Excellence", description: "European Architecture Awards 2022" },
];

export default async function CertificatesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("corporate.certificates");

  return (
    <Section className="pt-32 bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert) => (
          <div
            key={cert.title}
            className="p-8 bg-card border border-border hover:border-primary/50 transition-colors text-center"
          >
            <div className="w-16 h-16 mx-auto bg-primary/10 flex items-center justify-center mb-6">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-medium text-foreground mb-2">
              {cert.title}
            </h3>
            <p className="text-sm text-muted-foreground">{cert.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
