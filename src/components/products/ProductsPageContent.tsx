"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Check, Plus, Search } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { SiteIcon, type SiteIconName } from "@/components/ui/SiteIcon";
import { useTranslations } from "@/i18n/useTranslations";
import { useLocale } from "@/context/LocaleContext";
import { getWhatsAppUrl } from "@/config/siteConfig";
import { homeImages } from "@/components/home/homeImages";
import { siteImages } from "@/config/siteImages";
import { localizedPathForLocale } from "@/lib/localeCatalog";
import { PAGE_CONTAINER } from "@/lib/pageContainer";

const PRODUCT_IMAGES: Record<string, string> = {
  "argan-oil": homeImages.arganOil.src,
  "prickly-pear": homeImages.pricklyPearOil.src,
  "rose-water": homeImages.roseWater.src,
  "orange-blossom-water": homeImages.orangeBlossomWater.src,
  "aker-fassi": homeImages.akerFassi.src,
  "nila-powder": homeImages.nilaPowder.src,
  "black-soap": homeImages.blackSoap.src,
  "ghassoul-clay": homeImages.ghassoulClay.src,
  "sidr-powder": homeImages.sidrPowder.src,
  "orange-blossom-shower-gel": siteImages.catalog.orangeBlossomShowerGel.src,
  "argan-face-serum-oil": siteImages.catalog.arganFaceSerumOil.src,
  "argan-anti-aging-cream": siteImages.catalog.arganAntiAgingCream.src,
  "prickly-pear-anti-wrinkle-cream": siteImages.catalog.pricklyPearAntiWrinkleCream.src,
  "argan-body-milk": siteImages.catalog.arganBodyMilk.src,
  "argan-oil-conditioner": siteImages.catalog.arganOilConditioner.src,
  "taliouine-saffron": siteImages.catalog.taliouineSaffron.src,
  "moroccan-kohl": siteImages.catalog.moroccanKohl.src,
  "argan-foot-scrub": siteImages.catalog.arganFootScrub.src,
  "argan-lip-balm": siteImages.catalog.arganLipBalm.src,
};

const WHY_ICONS: readonly SiteIconName[] = ["cruelty-free", "certified", "private-label-bottles", "organic", "low-moq"];

export type ProductMeta = {
  sku: string;
  inci: string;
  category: string;
  categoryName: string;
};

const UI = {
  en: { home: "Home", products: "Products", all: "All", search: "Filter by product name or code", showing: "Showing {n} of {total} products", inci: "INCI name", code: "Product code", highlights: "Highlights", none: "No product matches your search." },
  fr: { home: "Accueil", products: "Produits", all: "Tous", search: "Filtrer par nom ou code produit", showing: "{n} produits sur {total}", inci: "Nom INCI", code: "Code produit", highlights: "Points forts", none: "Aucun produit ne correspond à votre recherche." },
  ar: { home: "الرئيسية", products: "المنتجات", all: "الكل", search: "ابحث باسم المنتج أو الرمز", showing: "عرض {n} من {total} منتجاً", inci: "الاسم INCI", code: "رمز المنتج", highlights: "المميزات", none: "لا يوجد منتج يطابق بحثك." },
} as const;

export default function ProductsPageContent({ meta }: { meta: Record<string, ProductMeta> }) {
  const t = useTranslations("products");
  const locale = useLocale();
  const ui = UI[locale] ?? UI.en;
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const seen = new Map<string, string>();
    for (const p of t.items) {
      const m = meta[p.id];
      if (m && !seen.has(m.category)) seen.set(m.category, m.categoryName);
    }
    return [...seen.entries()];
  }, [t.items, meta]);

  const visible = t.items.filter((p) => {
    const m = meta[p.id];
    if (category !== "all" && m?.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [p.title, p.description, m?.sku, m?.inci].some((v) => v?.toLowerCase().includes(q));
  });
  const whatsappBase = getWhatsAppUrl();
  const flip = locale === "ar";

  const viewDetailsText =
    locale === "fr"
      ? "Voir les détails"
      : locale === "ar"
      ? "عرض التفاصيل"
      : "View Specifications";

  return (
    <main className="pt-20 md:pt-24">
      <div className="theme-dark">
        {/* ── O&3 category hero ── */}
        <section className="pt-10 md:pt-14 pb-10 md:pb-14">
          <div className={PAGE_CONTAINER}>
            <Breadcrumbs
              items={[
                { label: ui.home, href: localizedPathForLocale("/", locale) },
                { label: ui.products },
              ]}
            />
            <div data-aos="fade-up" className="mt-8 max-w-4xl">
              <span className="eyebrow">{t.heroEyebrow}</span>
              <h1 className="mt-5 text-[2.6rem] sm:text-6xl lg:text-[4.5rem] font-bold leading-[1.02] tracking-[-0.025em] text-rose-light">
                {t.heroTitle}
              </h1>
              <p className="mt-6 text-lg text-white/85 max-w-2xl leading-relaxed">{t.heroDesc}</p>
            </div>
          </div>
        </section>

        {/* ── category pills between two lines ── */}
        <div className="border-y border-border">
          <div className={`${PAGE_CONTAINER} flex gap-2 overflow-x-auto py-4 drag-carousel`} role="tablist">
            {[["all", ui.all] as [string, string], ...categories].map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={category === key}
                onClick={() => setCategory(key)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
                  category === key ? "bg-rose text-white" : "text-white/85 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── search panel ── */}
        <section className="pt-10 md:pt-12 pb-10 md:pb-14">
          <div className={PAGE_CONTAINER}>
            <div data-aos="fade-up" className="rounded-[1.15rem] bg-card px-6 py-10 md:py-14 flex justify-center">
              <label className="relative w-full max-w-md">
                <span className="sr-only">{ui.search}</span>
                <Search className="pointer-events-none absolute start-5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={ui.search}
                  className="h-14 w-full rounded-full bg-white ps-14 pe-5 text-base text-ink placeholder:text-ink/50 outline-none focus:ring-2 focus:ring-rose-light"
                />
              </label>
            </div>
            <p className="mt-8 text-base font-bold text-white" aria-live="polite">
              {ui.showing.replace("{n}", String(visible.length)).replace("{total}", String(t.items.length))}
            </p>
          </div>
        </section>

        {/* ── product cards (grid), on the light background as before ── */}
        <section className="theme-light bg-background pt-14 md:pt-20 pb-20 md:pb-28">
          <div className={PAGE_CONTAINER}>
            {visible.length === 0 ? (
              <p className="rounded-[1.15rem] bg-card p-10 text-center text-muted-foreground">{ui.none}</p>
            ) : null}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {visible.map((p, i) => {
                const image = PRODUCT_IMAGES[p.id];
                const m = meta[p.id];
                const productUrl = localizedPathForLocale(`/products/${p.id}`, locale);
                const waLink = `${whatsappBase}?text=${encodeURIComponent(p.waMessage)}`;
                return (
                  <article
                    key={p.id}
                    data-aos="fade-up"
                    data-aos-delay={String((i % 3) * 150)}
                    className="group flex flex-col h-full bg-card rounded-[1.25rem] overflow-hidden card-lift"
                  >
                    <Link href={productUrl} className="img-zoom relative aspect-square w-full overflow-hidden bg-muted block">
                      {image ? (
                        <Image
                          src={image}
                          alt={p.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover"
                        />
                      ) : (
                        <span className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground/60">
                          {locale === "fr" ? "Photo bientôt disponible" : locale === "ar" ? "الصورة قريباً" : "Photo coming soon"}
                        </span>
                      )}
                      {m ? (
                        <span className="absolute top-4 start-4 rounded-full bg-ink/85 backdrop-blur-sm px-3 py-1 text-xs font-bold text-white">
                          {m.categoryName}
                        </span>
                      ) : null}
                    </Link>
                    <div className="p-6 md:p-7 flex flex-col flex-grow">
                      <Link href={productUrl}>
                        <h2 className="!text-foreground text-xl md:text-[1.4rem] font-bold mb-3 group-hover:!text-rose-dark transition-colors duration-200">
                          {p.title}
                        </h2>
                      </Link>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">
                        {p.description}
                      </p>
                      <ul className="space-y-2 border-t border-border pt-4 mb-6">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex gap-2 items-start text-xs text-foreground/80">
                            <Check className="w-3.5 h-3.5 text-rose shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      {m?.sku ? (
                        <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                          {ui.code}: <span className="text-foreground">{m.sku}</span>
                        </p>
                      ) : null}
                      <div className="flex flex-col gap-2.5">
                        <Link href={productUrl} className="btn-pill w-full text-sm">
                          {viewDetailsText}
                          <ArrowRight className={`w-3.5 h-3.5 ${flip ? "rotate-180" : ""}`} />
                        </Link>
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-pill-outline w-full text-sm text-foreground !border-border"
                        >
                          {t.inquireCta}
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      <section className="theme-dark py-20 md:py-28 border-t border-white/15">
        <div className={PAGE_CONTAINER}>
          <div data-aos="fade-up" className="max-w-3xl mx-auto text-center mb-16">
            <span className="eyebrow">{t.whyEyebrow}</span>
            <h2 className="section-title mt-4 mb-4">{t.whyTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {t.whyItems.map((item, index) => {
              const iconName = WHY_ICONS[index] ?? "low-moq";
              return (
                <div key={item.title} data-aos="fade-up" data-aos-delay={String(index * 150)} className="flex flex-col items-center text-center p-4">
                  <div className="w-16 h-16 rounded-full border-2 border-rose-light/60 text-rose-light flex items-center justify-center mb-6">
                    <SiteIcon name={iconName} className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-rose-light mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-background">
        <div className={`${PAGE_CONTAINER} max-w-3xl mx-auto`}>
          <div data-aos="fade-up" className="text-center mb-12">
            <span className="eyebrow">{t.faqEyebrow}</span>
            <h2 className="section-title font-bold mt-3">
              {t.faqTitle}
            </h2>
          </div>
          <div data-aos="fade-up" data-aos-delay="150" className="divide-y divide-border border-y border-border">
            {t.faqs.map((item) => (
              <details key={item.question} className="group">
                <summary className="cursor-pointer list-none py-6 flex items-center justify-between gap-6">
                  <h3 className="font-bold text-lg md:text-xl text-foreground text-start group-hover:text-rose-dark transition-colors">{item.question}</h3>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose text-white transition-transform duration-300 group-open:rotate-45"><Plus className="w-4 h-4" aria-hidden /></span>
                </summary>
                <div className="pb-6 pe-14 text-base text-muted-foreground leading-relaxed">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
          <p className="mt-16 text-center text-base text-foreground/85">
            {t.faqStillQuestions}{" "}
            <Link
              href={localizedPathForLocale("/contact", locale)}
              className="text-rose-dark font-bold underline underline-offset-4 decoration-2"
            >
              {t.faqContact}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
