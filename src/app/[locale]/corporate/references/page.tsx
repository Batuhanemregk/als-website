import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section, SectionHeader } from "@/components/ui/section";

const references = [
  "Company Alpha", "Beta Holdings", "Gamma Group", "Delta Corp",
  "Epsilon Industries", "Zeta Developments", "Eta Properties", "Theta Investments",
];

export default async function ReferencesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("corporate.references");

  return (
    <Section className="pt-32 bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {references.map((name) => (
          <div
            key={name}
            className="aspect-[3/2] bg-card border border-border flex items-center justify-center p-6 hover:border-primary/50 transition-colors"
          >
            <span className="text-muted-foreground font-medium">{name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
