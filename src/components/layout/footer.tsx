import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { key: "about", href: "/corporate/about" },
    { key: "projects", href: "/projects" },
    { key: "services", href: "/services" },
    { key: "blog", href: "/blog" },
    { key: "contact", href: "/contact" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="text-2xl font-serif font-bold tracking-widest">
              ALS<span className="text-primary"> GROUP</span>
            </Link>
            <p className="text-muted-foreground text-sm">{t("tagline")}</p>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-foreground mb-6">
              {t("quickLinks")}
            </h3>
            <nav className="flex flex-col gap-3">
              {quickLinks.map(({ key, href }) => (
                <Link
                  key={key}
                  href={href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {tNav(key)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-foreground mb-6">
              {t("services")}
            </h3>
            <nav className="flex flex-col gap-3">
              <Link
                href="/services/mimarlik-hizmetlerimiz"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Mimarlık Hizmetleri
              </Link>
              <Link
                href="/services/muhendislik-hizmetlerimiz"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Mühendislik Hizmetleri
              </Link>
              <Link
                href="/services/mobilya-hizmetlerimiz"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Mobilya Hizmetleri
              </Link>
              <Link
                href="/services/peyzaj-cevre-duzenleme"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Peyzaj Hizmetleri
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-foreground mb-6">
              {t("connect")}
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-1 shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Seyrantepe Mah. Çelik Cad. Yıldız Sk. No: 5/2 Kağıthane/İstanbul
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <a
                  href="tel:+902122890821"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  +90 212 289 08 21
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <a
                  href="mailto:info@alsgroup.tr"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  info@alsgroup.tr
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {t("copyright", { year: currentYear })}
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {t("privacy")}
            </Link>
            <Link
              href="/terms"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
