import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section, SectionHeader } from "@/components/ui/section";
import Image from "next/image";
import { Linkedin } from "lucide-react";

const teamMembers = [
  {
    name: "Ahmet Yılmaz",
    role: { en: "Founder & Principal Architect", tr: "Kurucu & Baş Mimar" },
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Elif Kaya",
    role: { en: "Design Director", tr: "Tasarım Direktörü" },
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Mehmet Demir",
    role: { en: "Project Lead", tr: "Proje Lideri" },
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    linkedin: "https://linkedin.com",
  },
  {
    name: "Zeynep Özkan",
    role: { en: "Interior Design Lead", tr: "İç Mimarlık Lideri" },
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    linkedin: "https://linkedin.com",
  },
];

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("corporate.team");

  return (
    <Section className="pt-32 bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamMembers.map((member) => (
          <div key={member.name} className="group">
            <div className="relative aspect-[3/4] overflow-hidden mb-4">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 w-10 h-10 bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <Linkedin className="w-5 h-5 text-primary-foreground" />
                </a>
              )}
            </div>
            <h3 className="text-lg font-serif font-medium text-foreground">
              {member.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {member.role[locale as "en" | "tr"]}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
