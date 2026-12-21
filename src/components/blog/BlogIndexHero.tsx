"use client";

import { useTranslations } from "@/i18n/useTranslations";

export default function BlogIndexHero() {
  const t = useTranslations("blog");

  return (
    <section className="theme-dark page-hero py-20 md:py-28">
      <div className="container-wide px-4 md:px-8 text-center max-w-4xl mx-auto">
        <span className="eyebrow mb-4">
          {t.indexEyebrow}
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.01em] text-foreground leading-tight mb-6">
          {t.indexTitle}
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
          {t.indexDesc}
        </p>
      </div>
    </section>
  );
}
