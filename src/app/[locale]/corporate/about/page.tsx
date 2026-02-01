import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section, SectionHeader } from "@/components/ui/section";
import Image from "next/image";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("corporate.about");

  return (
    <Section className="pt-32 bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            ALS Studio was founded in 2002 with a singular vision: to create architectural spaces that transcend the ordinary and become lasting legacies. Over two decades later, we continue to push the boundaries of design excellence.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Our multidisciplinary team of architects, interior designers, and urban planners brings together diverse perspectives to deliver holistic solutions. We believe that great architecture is born from the intersection of art, science, and human experience.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From luxury residences to iconic commercial towers, our portfolio reflects our commitment to innovation, sustainability, and timeless elegance. Every project we undertake is an opportunity to create something extraordinary.
          </p>

          <div className="grid grid-cols-3 gap-8 mt-12">
            <div>
              <span className="text-4xl font-serif font-bold text-primary">20+</span>
              <p className="text-sm text-muted-foreground mt-2">Years Experience</p>
            </div>
            <div>
              <span className="text-4xl font-serif font-bold text-primary">150+</span>
              <p className="text-sm text-muted-foreground mt-2">Projects Completed</p>
            </div>
            <div>
              <span className="text-4xl font-serif font-bold text-primary">35+</span>
              <p className="text-sm text-muted-foreground mt-2">Design Awards</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
              alt="ALS Studio"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-primary z-[-1]" />
        </div>
      </div>
    </Section>
  );
}
