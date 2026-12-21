"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";
import { useLocale } from "@/context/LocaleContext";
import { FlagIcon, flagLabelForLanguage } from "./FlagIcon";
import { getWhatsAppUrl, siteConfig } from "@/config/siteConfig";
import { pathnameToLogical } from "@/lib/localePaths";
import { localizedPathForLocale, localesForPath } from "@/lib/localeCatalog";

const navLinkClass =
  "nav-link shrink-0 whitespace-nowrap text-[15px] xl:text-base font-bold text-white hover:text-rose-light transition-colors duration-200";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() ?? "/";
  const locale = useLocale();
  const t = useTranslations("home");
  const logical = pathnameToLogical(pathname);
  const flipArrow = locale === "ar";

  const navItems = [
    { logical: "/about", label: t.navAbout },
    { logical: "/products", label: t.navProducts },
    { logical: "/benefits", label: t.navBenefits },
    { logical: "/private-label-moroccan-cosmetics", label: t.navPrivateLabel },
    { logical: "/blog", label: t.navBlog },
    { logical: "/contact", label: t.navContact },
  ].map((item) => ({
    href: localizedPathForLocale(item.logical, locale),
    label: item.label,
  }));

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setIsLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const contactHref = localizedPathForLocale("/contact", locale);

  // O&3 header: transparent over the home video, solid deep wine everywhere else / once scrolled.
  const isHome = logical === "/";
  const transparent = isHome && !scrolled && !isMobileMenuOpen;

  const isActive = (href: string) =>
    href === localizedPathForLocale("/", locale)
      ? pathname === href
      : pathname.startsWith(href);

  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 text-white transition-[background-color,box-shadow] duration-300 ${
        transparent
          ? "bg-transparent"
          : "bg-ink shadow-[0_10px_30px_-20px_rgba(0,0,0,0.6)]"
      }`}
    >
      <nav className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20 h-20 lg:h-24 flex items-center justify-between gap-3 lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-6 xl:gap-10">
        <Link
          href={localizedPathForLocale("/", locale)}
          className="site-brand flex items-center shrink-0 -translate-y-1.5 lg:-translate-y-2"
          dir="ltr"
          aria-label={siteConfig.brandName}
        >
          <Image
            src="/moroccan-cosmetic-logo.svg"
            alt={`${siteConfig.brandName} logo`}
            width={1666}
            height={596}
            priority
            className="site-logo h-11 lg:h-[3.25rem] w-auto max-w-[11rem] lg:max-w-[13rem] object-contain object-left"
          />
        </Link>

        <div className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 2xl:gap-10 min-w-0">
          {navItems.filter(({ href }) => href !== contactHref).map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={navLinkClass}
              aria-current={isActive(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen((o) => !o)}
              className="flex items-center justify-center gap-1.5 h-[3.25rem] px-2.5 rounded-full bg-transparent text-white hover:bg-white/10 transition-colors duration-200 cursor-pointer"
              aria-label="Select language"
            >
              <FlagIcon
                language={locale}
                className="h-3.5 w-[1.35rem] shrink-0 overflow-hidden rounded-[2px] border border-white/20"
              />
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/80 transition-transform duration-200 ${isLangOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isLangOpen && (
              <div className="absolute end-0 mt-2 w-48 rounded-2xl border border-border bg-background text-foreground shadow-xl p-1.5 z-50 animate-fade-in">
                {localesForPath(logical).map((lang) => (
                  <Link
                    key={lang}
                    href={localizedPathForLocale(logical, lang)}
                    onClick={() => setIsLangOpen(false)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                      locale === lang
                        ? "text-rose font-semibold bg-rose/5"
                        : "text-foreground/75 hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <FlagIcon language={lang} />
                    <span>{flagLabelForLanguage(lang)}</span>
                    {locale === lang && (
                      <span className="ms-auto w-1.5 h-1.5 rounded-full bg-rose" />
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={localizedPathForLocale("/contact", locale)}
            className="inline-flex items-center justify-center h-[3.25rem] px-[1.4rem] rounded-full bg-rose hover:bg-rose-dark text-white font-bold text-base tracking-[-0.01em] transition-colors whitespace-nowrap"
          >
            {t.navContact}
          </Link>
          <Link
            href={localizedPathForLocale("/contact", locale)}
            className="hidden xl:inline-flex items-center justify-center h-[3.25rem] px-[1.4rem] rounded-full bg-white hover:bg-blush text-ink font-bold text-base tracking-[-0.01em] transition-colors whitespace-nowrap"
          >
            {t.headerRequestQuote}
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <div className="flex items-center gap-0.5">
            {localesForPath(logical).map((lang) => (
              <Link
                key={lang}
                href={localizedPathForLocale(logical, lang)}
                className={`px-1.5 py-1 rounded text-xs font-bold transition-all ${
                  locale === lang ? "bg-white/20" : "opacity-60 hover:opacity-100"
                }`}
                title={flagLabelForLanguage(lang)}
                aria-label={flagLabelForLanguage(lang)}
              >
                <FlagIcon
                  language={lang}
                  className="h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px] border border-black/10"
                />
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-full bg-white text-ink hover:bg-blush transition-colors"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="theme-dark lg:hidden fixed inset-x-0 top-20 bottom-0 overflow-y-auto px-6 py-8 flex flex-col gap-1 animate-fade-in">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsMobileMenuOpen(false)}
              aria-current={isActive(href) ? "page" : undefined}
              className="flex items-center justify-between border-b border-border py-4 text-2xl font-bold tracking-tight text-white hover:text-rose-light aria-[current=page]:text-rose-light transition-colors"
            >
              {label}
            </Link>
          ))}

          <div className="h-6" />

          <Link
            href={localizedPathForLocale("/contact", locale)}
            onClick={() => setIsMobileMenuOpen(false)}
            className="btn-pill w-full mb-3"
          >
            {t.headerRequestQuote}
          </Link>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill w-full !bg-[#25D366] hover:!bg-[#1ebe5d]"
            aria-label={t.chatWhatsApp}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            {t.chatWhatsApp}
          </a>
        </div>
      )}
    </header>
  );
}
