"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "./locale-switcher";

const navItems = [
  {
    key: "corporate",
    href: "/corporate/about",
    children: [
      { key: "about", href: "/corporate/about" },
      { key: "team", href: "/corporate/team" },
      { key: "references", href: "/corporate/references" },
      { key: "certificates", href: "/corporate/certificates" },
      { key: "gallery", href: "/corporate/gallery" },
    ],
  },
  { key: "services", href: "/services" },
  { key: "projects", href: "/projects" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const t = useTranslations("nav");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-serif font-bold tracking-widest text-foreground z-50"
        >
          ALS<span className="text-primary"> GROUP</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <div
              key={item.key}
              className="relative"
              onMouseEnter={() =>
                item.children && setActiveDropdown(item.key)
              }
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "text-sm uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-1",
                  pathname.includes(item.href)
                    ? "text-primary"
                    : "text-foreground/80"
                )}
              >
                {t(item.key)}
                {item.children && (
                  <ChevronDown className="h-3 w-3" />
                )}
              </Link>

              {/* Dropdown */}
              {item.children && (
                <AnimatePresence>
                  {activeDropdown === item.key && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 py-2 bg-card border border-border min-w-[180px]"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.key}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-secondary transition-colors"
                        >
                          {t(child.key)}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}

          {/* Locale Switcher */}
          <LocaleSwitcher />
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden z-50 text-foreground p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background z-40 lg:hidden"
            >
              <nav className="flex flex-col items-center justify-center h-full gap-6">
                {navItems.map((item) => (
                  <div key={item.key} className="text-center">
                    <Link
                      href={item.href}
                      className="text-2xl font-serif font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {t(item.key)}
                    </Link>
                    {item.children && (
                      <div className="mt-2 flex flex-col gap-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.key}
                            href={child.href}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                          >
                            {t(child.key)}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="mt-4">
                  <LocaleSwitcher />
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
