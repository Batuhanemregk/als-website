import { setRequestLocale, getTranslations } from "next-intl/server";
import { Section, SectionHeader } from "@/components/ui/section";
import { ContactForm } from "./contact-form";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  const contactInfo = [
    {
      icon: MapPin,
      label: t("info.address"),
      value: "Seyrantepe Mah. Çelik Cad. Yıldız Sk. No: 5/2 Kağıthane/İstanbul",
    },
    {
      icon: Phone,
      label: t("info.phone"),
      value: "+90 212 289 08 21",
      href: "tel:+902122890821",
    },
    {
      icon: Mail,
      label: t("info.email"),
      value: "info@alsgroup.tr",
      href: "mailto:info@alsgroup.tr",
    },
    {
      icon: Clock,
      label: t("info.hours"),
      value: "Pzt - Cuma: 09:00 - 18:00",
    },
  ];

  return (
    <Section className="pt-32 bg-background">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
        {/* Form */}
        <div className="lg:col-span-3">
          <ContactForm />
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border p-8 space-y-8">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-foreground">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="mt-8 aspect-square bg-card border border-border flex items-center justify-center">
            <p className="text-muted-foreground text-sm">Map Integration</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
