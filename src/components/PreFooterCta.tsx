"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getWhatsAppUrl } from "@/config/siteConfig";
import { PAGE_CONTAINER } from "@/lib/pageContainer";
import { useTranslations } from "@/i18n/useTranslations";

export default function PreFooterCta() {
  const t = useTranslations("home");
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section className="pt-16 md:pt-24 pb-12 md:pb-16" aria-labelledby="pre-footer-cta-title">
      <div className={PAGE_CONTAINER}>
        <div data-aos="fade-up" className="relative overflow-hidden rounded-[1.5rem] bg-rose px-6 py-12 md:px-14 md:py-16 text-white">
          <div
            className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/10"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-32 -start-20 h-72 w-72 rounded-full bg-rose-dark/40 blur-2xl"
            aria-hidden
          />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="max-w-2xl">
              <h2
                id="pre-footer-cta-title"
                className="!text-white text-3xl md:text-[2.6rem] leading-[1.1] font-bold mb-4"
              >
                {t.preFooterTitle}
              </h2>
              <p className="text-white/90 text-base md:text-lg leading-relaxed">
                {t.preFooterDesc}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <Link href="/contact/" className="btn-pill-light">
                {t.headerRequestQuote}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline text-white"
              >
                {t.chatWhatsApp}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
