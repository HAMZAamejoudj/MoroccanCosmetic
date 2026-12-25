"use client";

import Image from "next/image";
import Link from "next/link";
import HeroTypewriter from "@/components/home/HeroTypewriter";
import HeroSlider from "@/components/home/HeroSlider";
import { siteImages } from "@/config/siteImages";
import type { SiteLocale } from "@/i18n/locale";
import type enHomePage from "@/i18n/locales/en/homePage.json";
import type enHome from "@/i18n/locales/en/home.json";
import type enBlog from "@/i18n/locales/en/blog.json";
import {
  ArrowRight,
  Check,
} from "lucide-react";
import { SiteIcon, type SiteIconName } from "@/components/ui/SiteIcon";
import { businessFacts } from "@/config/businessFacts";
import { getWhatsAppUrl } from "@/config/siteConfig";
import { localizedPathForLocale } from "@/lib/localeCatalog";
import { getHomeFaqItems } from "./homeFaq";
import { homeImages } from "./homeImages";
import LatestGuidesSection, { type LatestGuidePost } from "./LatestGuidesSection";
import { PAGE_CONTAINER } from "@/lib/pageContainer";
import DragCarousel from "@/components/ui/DragCarousel";

const bodyText = "text-muted-foreground leading-relaxed";

const CATALOG_IMAGES = [
  homeImages.arganOil,
  homeImages.pricklyPearOil,
  homeImages.blackSoap,
  homeImages.ghassoulClay,
  homeImages.roseWater,
  homeImages.orangeBlossomWater,
  homeImages.nilaPowder,
  homeImages.sidrPowder,
  homeImages.akerFassi,
  siteImages.catalog.orangeBlossomShowerGel,
  siteImages.catalog.arganFaceSerumOil,
  siteImages.catalog.arganAntiAgingCream,
  siteImages.catalog.pricklyPearAntiWrinkleCream,
  siteImages.catalog.arganBodyMilk,
  siteImages.catalog.arganOilConditioner,
  siteImages.catalog.taliouineSaffron,
  siteImages.catalog.moroccanKohl,
  siteImages.catalog.arganFootScrub,
  siteImages.catalog.arganLipBalm,
] as const;

const CATALOG_SLUGS = [
  "argan-oil",
  "prickly-pear",
  "black-soap",
  "ghassoul-clay",
  "rose-water",
  "orange-blossom-water",
  "nila-powder",
  "sidr-powder",
  "aker-fassi",
  "orange-blossom-shower-gel",
  "argan-face-serum-oil",
  "argan-anti-aging-cream",
  "prickly-pear-anti-wrinkle-cream",
  "argan-body-milk",
  "argan-oil-conditioner",
  "taliouine-saffron",
  "moroccan-kohl",
  "argan-foot-scrub",
  "argan-lip-balm",
] as const;

const DOC_ICONS: readonly SiteIconName[] = ["certified", "quality-verified", "organic", "cruelty-free", "low-moq"];
const AUDIENCE_ICONS: readonly SiteIconName[] = ["private-label-bottles", "skin-care", "cream-jar", "formulation-lab"];
const ORDER_ICONS: readonly SiteIconName[] = ["fast-quote", "botanical-oil", "certified", "formulation-lab", "low-moq"];
const FACTORY_ICONS: readonly SiteIconName[] = ["organic", "certified", "quality-verified", "private-label-bottles"];

function HeroTrustPoints({
  factoryLabel,
  batchDocsLabel,
  bulkLabel,
  exportLabel,
}: {
  factoryLabel: string;
  batchDocsLabel: string;
  bulkLabel: string | null;
  exportLabel: string | null;
}) {
  const points: { text: string; icon: SiteIconName }[] = [
    { text: factoryLabel, icon: "organic" },
  ];
  if (bulkLabel) {
    points.push({ text: bulkLabel, icon: "low-moq" });
  }
  points.push({ text: batchDocsLabel, icon: "certified" });
  if (exportLabel) {
    points.push({ text: exportLabel, icon: "quality-verified" });
  }

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-9 max-w-xl">
      {points.map(({ text, icon }) => (
        <li key={text} className="flex items-center gap-2.5 text-sm font-semibold text-white/90">
          <SiteIcon name={icon} className="w-5 h-5 text-rose-light" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

type HomeCopy = typeof enHomePage;
type NavCopy = typeof enHome;
type BlogCopy = typeof enBlog;

export default function HomePageContent({
  locale,
  copy: t,
  nav: tNav,
  blog: tBlog,
  latestGuides,
}: {
  locale: SiteLocale;
  copy: HomeCopy;
  nav: NavCopy;
  blog: BlogCopy;
  latestGuides: LatestGuidePost[];
}) {
  const faqItems = getHomeFaqItems(t);
  const flipArrow = locale === "ar";
  const whatsappUrl = getWhatsAppUrl();

  const bulkTrust =
    businessFacts.moq != null
      ? t.heroTrustBulkFrom.replace("{{moq}}", businessFacts.moq)
      : null;
  const exportTrust =
    businessFacts.exportCountryCount != null
      ? t.heroTrustExport.replace("{{count}}", String(businessFacts.exportCountryCount))
      : null;

  const catalogProductCards = t.catalogProducts.map((product, i) => ({
    ...product,
    slug: CATALOG_SLUGS[i],
    // New products have no photo yet: the card shows a placeholder.
    image: CATALOG_IMAGES[i] as (typeof CATALOG_IMAGES)[number] | undefined,
  }));

  const orderSteps = t.orderSteps.map((step, i) => ({
    ...step,
    icon: ORDER_ICONS[i],
  }));

  const documentItems = t.docItems.map((doc, i) => {
    let title = doc.title;
    if (i === 3 && businessFacts.coaProducts) {
      title = t.docCoaWithProducts.replace("{{products}}", businessFacts.coaProducts);
    }
    return { ...doc, title, icon: DOC_ICONS[i] };
  });

  return (
    <main>
      <section
        id="home"
        className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-20 md:pt-32 md:pb-24 overflow-hidden bg-ink"
      >
        <HeroSlider
          video={{
            src: "/videos/argan-forest-hero.mp4",
            mobileSrc: "/videos/argan-forest-hero-mobile.mp4",
            poster: "/videos/argan-forest-hero-poster.jpg",
          }}
        />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          <div className="home-hero-card relative max-w-3xl text-white">
            <div className="hero-card-enter">
            <div className="hero-slide-content">
            <p className="eyebrow !text-rose-light mb-5">
              {t.heroEyebrow}
            </p>
            <h1 className="text-[2.1rem] md:text-[2.8rem] lg:text-[3.1rem] font-bold tracking-[-0.01em] leading-[1.1] mb-5 text-white">
              {t.heroTitle}{" "}
              <span className="sr-only">{t.heroTitleAccent}</span>
              <HeroTypewriter
                className="hero-accent block min-h-[1.15em] font-sans font-bold tracking-tight"
                phrases={
                  locale === "fr"
                    ? [t.heroTitleAccent, "vrac pour vos formules", "marque blanche à votre nom"]
                    : locale === "ar"
                      ? [t.heroTitleAccent, "للسبا والفنادق", "لعلامتكم التجارية"]
                      : [t.heroTitleAccent, "Bulk Supply", "Spas & Hotels", "Your Own Brand"]
                }
              />
            </h1>
            <p className="text-base text-white/90 leading-relaxed mb-6 max-w-xl">
              {t.heroIntro}
            </p>
            <div className="flex flex-wrap items-center gap-2 mb-7 text-xs md:text-sm text-white">
              <span className="font-bold text-rose-light self-center me-1">
                {locale === "fr" ? "Produits phares :" : locale === "ar" ? "أبرز المنتجات:" : "Flagship:"}
              </span>
              <Link
                href={localizedPathForLocale("/products/argan-oil", locale)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white hover:text-ink border border-white/25 backdrop-blur-sm transition-colors font-semibold"
              >
                {locale === "fr" ? "Huile d'Argan" : locale === "ar" ? "زيت الأركان" : "Argan Oil"}
              </Link>
              <Link
                href={localizedPathForLocale("/products/prickly-pear", locale)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white hover:text-ink border border-white/25 backdrop-blur-sm transition-colors font-semibold"
              >
                {locale === "fr" ? "Figue de Barbarie" : locale === "ar" ? "التين الشوكي" : "Prickly Pear"}
              </Link>
              <Link
                href={localizedPathForLocale("/products/black-soap", locale)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white hover:text-ink border border-white/25 backdrop-blur-sm transition-colors font-semibold"
              >
                {locale === "fr" ? "Savon Noir" : locale === "ar" ? "الصابون البلدي" : "Black Soap"}
              </Link>
              <Link
                href={localizedPathForLocale("/products/ghassoul-clay", locale)}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white hover:text-ink border border-white/25 backdrop-blur-sm transition-colors font-semibold"
              >
                {locale === "fr" ? "Ghassoul" : locale === "ar" ? "طين الغاسول" : "Ghassoul Clay"}
              </Link>
            </div>
            <HeroTrustPoints
              factoryLabel={t.heroTrustFactory}
              batchDocsLabel={t.heroTrustBatchDocs}
              bulkLabel={bulkTrust}
              exportLabel={exportTrust}
            />
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <Link
                href={localizedPathForLocale("/contact", locale)}
                className="btn-pill"
              >
                {t.heroBtnCatalog}
                <ArrowRight className={`w-4 h-4 ${flipArrow ? "rotate-180" : ""}`} />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline text-white"
              >
                {tNav.chatWhatsApp}
              </a>
            </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What We Make: heading row, then a light product slider ── */}
      <section className="py-20 md:py-28 bg-blush/50 overflow-hidden">
        <div className={PAGE_CONTAINER}>
          <div data-aos="fade-up" className="grid gap-6 lg:grid-cols-12 lg:items-end mb-12 md:mb-14">
            <div className="lg:col-span-6">
              <p className="eyebrow mb-4">{t.catalogEyebrow}</p>
              <h2 className="text-[2.4rem] sm:text-5xl lg:text-[3.6rem] font-bold leading-[1.02] tracking-[-0.025em]">
                {t.catalogTitle}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className={`text-lg ${bodyText} mb-6`}>{t.catalogIntro}</p>
              <Link href={localizedPathForLocale("/products", locale)} className="btn-pill">
                {t.catalogLink}
                <ArrowRight className={`w-4 h-4 ${flipArrow ? "rotate-180" : ""}`} />
              </Link>
            </div>
          </div>

          <DragCarousel
            autoScroll
            trackClassName="pb-2 bleed-end"
          >
            {catalogProductCards.map(({ slug, image, title, description }, i) => {
              const productUrl = localizedPathForLocale(`/products/${slug}`, locale);
              return (
                <Link
                  key={title}
                  href={productUrl}
                  draggable={false}
                  data-aos="fade-up"
                  data-aos-delay={String(Math.min(i, 4) * 150)}
                  className="product-tile group snap-start shrink-0 w-[72vw] max-w-[18.5rem] sm:w-[17rem] lg:w-[18.5rem] flex flex-col rounded-[1.25rem] bg-card p-3 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_hsl(var(--ink)/0.35)]"
                >
                  <span className="img-zoom relative block aspect-square overflow-hidden rounded-[0.9rem] bg-blush">
                    {image ? (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="300px"
                        loading="lazy"
                        draggable={false}
                        className="object-cover"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                        {locale === "fr" ? "Photo bientôt disponible" : locale === "ar" ? "الصورة قريباً" : "Photo coming soon"}
                      </span>
                    )}
                  </span>
                  <span className="flex flex-1 flex-col px-3 pt-5 pb-3">
                    <span className="text-lg font-bold tracking-[-0.01em] text-foreground leading-snug mb-2 group-hover:text-rose-dark transition-colors">
                      {title}
                    </span>
                    <span className="text-[15px] leading-[1.45] text-muted-foreground line-clamp-2 mb-5">{description}</span>
                    <span className="mt-auto flex items-center justify-between border-t border-border pt-4">
                      <span className="text-sm font-bold text-foreground">
                        {locale === "fr" ? "Voir le produit" : locale === "ar" ? "عرض المنتج" : "View product"}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush text-rose-dark transition-colors duration-300 group-hover:bg-rose group-hover:text-white">
                        <ArrowRight className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 ${flipArrow ? "rotate-180" : ""}`} />
                      </span>
                    </span>
                  </span>
                </Link>
              );
            })}
          </DragCarousel>

          {businessFacts.carrierOils || businessFacts.essentialOils ? (
            <div className="mt-10 max-w-3xl" data-aos="fade-up">
              {businessFacts.carrierOils ? (
                <p className={`text-sm ${bodyText}`}>
                  <strong className="font-semibold text-foreground">{t.carrierOilsLabel}</strong>{" "}
                  {businessFacts.carrierOils}
                </p>
              ) : null}
              {businessFacts.essentialOils ? (
                <p className={`mt-3 text-sm ${bodyText}`}>
                  <strong className="font-semibold text-foreground">{t.essentialOilsLabel}</strong>{" "}
                  {businessFacts.essentialOils}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {/* ── Taliouine Saffron Video Showcase ── */}
      <section className="py-16 md:py-24 bg-blush/50">
        <div className={PAGE_CONTAINER}>
          <div data-aos="fade-up" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="media-frame aspect-video w-full overflow-hidden rounded-[1.5rem] bg-ink shadow-md">
              <video
                className="h-full w-full object-cover"
                src="/videos/taliouine-saffron.mp4"
                poster="/videos/taliouine-saffron-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={t.saffronTitle}
              />
            </div>
            <div>
              <p className="eyebrow mb-3">{t.saffronEyebrow}</p>
              <h2 className="section-title font-bold mb-5">{t.saffronTitle}</h2>
              <p className={`text-lg ${bodyText} mb-8`}>{t.saffronDesc}</p>
              <Link
                href={localizedPathForLocale("/products/taliouine-saffron", locale)}
                className="btn-pill"
              >
                {t.saffronCta}
                <ArrowRight className={`w-4 h-4 ${flipArrow ? "rotate-180" : ""}`} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── O&3 "text + image": photo runs to the screen edge, text beside it ── */}
      <section className="py-16 md:py-24 bg-background">
        <div className={PAGE_CONTAINER}>
          <div data-aos="fade-up" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div className="media-frame bleed-start aspect-[3/2] lg:aspect-auto lg:h-full lg:min-h-[26rem]">
              <Image
                src={homeImages.manufacturing.src}
                alt={homeImages.manufacturing.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover object-center"
              />
            </div>
            <div>
              <h2 className="section-title font-bold mb-6">{t.factoryTitle}</h2>
              <p className={`text-lg ${bodyText} mb-6`}>{t.factoryIntro}</p>
              <ul className="mb-8 border-t border-border">
                {t.factoryPoints.map((item, i) => (
                  <li key={item.title} className="flex gap-4 py-4 border-b border-border">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose/10 text-rose">
                      <SiteIcon name={FACTORY_ICONS[i]} className="w-5 h-5" />
                    </span>
                    <p className={`text-base ${bodyText}`}>
                      <strong className="block text-lg font-bold tracking-[-0.01em] text-foreground">{item.title}</strong>
                      {item.desc}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="flex items-start gap-3 text-base text-foreground/85 leading-relaxed mb-8">
                <Check className="w-5 h-5 text-rose shrink-0 mt-0.5" />
                {t.factoryTip}
              </p>
              <Link href={localizedPathForLocale("/about", locale)} className="btn-pill">
                {tNav.navAbout}
                <ArrowRight className={`w-4 h-4 ${flipArrow ? "rotate-180" : ""}`} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── text + image, reversed ── */}
      <section className="py-16 md:py-24 bg-background">
        <div className={PAGE_CONTAINER}>
          <div data-aos="fade-up" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <div className="lg:order-2 media-frame bleed-end aspect-[3/2] lg:aspect-auto lg:h-full lg:min-h-[26rem]">
              <Image
                src={homeImages.qualityDocuments.src}
                alt={homeImages.qualityDocuments.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover object-center"
              />
            </div>
            <div className="lg:order-1">
              <p className="eyebrow mb-4">{t.docsEyebrow}</p>
              <h2 className="section-title font-bold mb-6">{t.docsTitle}</h2>
              <p className={`text-lg ${bodyText} mb-6`}>{t.docsIntro}</p>
              <ul className="border-t border-border">
                {documentItems.map(({ title, description, icon }) => (
                  <li key={title} className="flex gap-4 py-4 border-b border-border">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose/10 text-rose">
                      <SiteIcon name={icon} className="w-5 h-5" />
                    </span>
                    <p className={`text-base ${bodyText}`}>
                      <strong className="block text-lg font-bold tracking-[-0.01em] text-foreground">{title}</strong>
                      {description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── O&3 "large quote": huge statement, photos breaking out of the grid ── */}
      <section className="py-20 md:py-28 bg-background overflow-hidden">
        <div className={PAGE_CONTAINER}>
          <h2
            data-aos="fade-up"
            className="statement-title !text-foreground lg:text-end lg:ms-auto lg:max-w-[70%] mb-10 lg:-mb-16 relative z-10"
          >
            {t.shippingTitle}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            <div data-aos="fade-up" className="lg:col-span-5 media-frame bleed-start aspect-[4/3]">
              <Image
                src={siteImages.benefitsGallery.palletShipment.src}
                alt={siteImages.benefitsGallery.palletShipment.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <div data-aos="fade-up" data-aos-delay="150" className="lg:col-span-4 lg:col-start-7 lg:pb-6">
              <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-rose text-white">
                <SiteIcon name="low-moq" className="w-7 h-7" />
              </span>
              <p className={`text-lg ${bodyText} mb-8`}>
                {t.shippingBody}
                {businessFacts.shippingPortsIncoterms ? ` ${businessFacts.shippingPortsIncoterms}` : null}
              </p>
              <Link href={localizedPathForLocale("/contact", locale)} className="btn-pill">
                {tNav.headerRequestQuote}
                <ArrowRight className={`w-4 h-4 ${flipArrow ? "rotate-180" : ""}`} />
              </Link>
            </div>
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="hidden lg:block lg:col-span-2 lg:col-start-11 lg:self-start lg:mt-24 media-frame bleed-end aspect-[3/4]"
            >
              <Image
                src={siteImages.benefitsGallery.ibcContainer.src}
                alt={siteImages.benefitsGallery.ibcContainer.alt}
                fill
                sizes="20vw"
                loading="lazy"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Three ways to buy (dark, cards come in one after another) ── */}
      <section className="theme-dark py-20 md:py-28">
        <div className={PAGE_CONTAINER}>
          <div data-aos="fade-up" className="grid gap-6 lg:grid-cols-2 lg:items-end mb-12 md:mb-14">
            <h2 className="section-title font-bold">{t.buyTitle}</h2>
            <p className={`text-lg ${bodyText}`}>{t.buyIntro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {[
              { icon: "argan-oil" as SiteIconName, title: t.buyBulkTitle, desc: t.buyBulkDesc, best: t.buyBulkBest },
              { icon: "cream-jar" as SiteIconName, title: t.buyRetailTitle, desc: t.buyRetailDesc, best: t.buyRetailBest },
              { icon: "private-label-bottles" as SiteIconName, title: t.buyPlTitle, desc: t.buyPlDesc, best: t.buyPlBest },
            ].map((card, i) => (
              <div
                key={card.title}
                data-aos="fade-up"
                data-aos-delay={String(i * 300)}
                className="flex flex-col p-8 md:p-9 rounded-[1.15rem] bg-card"
              >
                <span className="w-16 h-16 rounded-full bg-rose text-white flex items-center justify-center mb-7">
                  <SiteIcon name={card.icon} className="w-8 h-8" />
                </span>
                <p className="text-2xl font-bold tracking-[-0.01em] mb-3 text-white">{card.title}</p>
                <p className={`mb-6 flex-grow ${bodyText}`}>{card.desc}</p>
                <div className="pt-5 border-t border-border">
                  <p className="text-sm font-bold text-rose-light mb-1">{t.buyBestFor}</p>
                  <p className={`text-sm ${bodyText}`}>{card.best}</p>
                </div>
              </div>
            ))}
          </div>
          <p data-aos="fade-up" className={`mt-10 text-center ${bodyText}`}>
            <span className="font-bold text-white me-1">{t.buyNotSure}</span>
            <Link href={localizedPathForLocale("/contact", locale)} className="text-rose-light underline underline-offset-4 font-bold">
              {t.buyNotSureLink}
            </Link>
            {t.buyNotSureEnd}
          </p>
        </div>
      </section>

      {/* ── Who we work with (O&3 usps rhythm) ── */}
      <section className="py-20 md:py-28 bg-background">
        <div className={PAGE_CONTAINER}>
          <div data-aos="fade-up" className="max-w-2xl mb-12 md:mb-14">
            <p className="eyebrow mb-4">{t.partnersEyebrow}</p>
            <h2 className="section-title font-bold">{t.partnersTitle}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {t.audience.map((item, i) => (
              <div key={item.title} data-aos="fade-up" data-aos-delay={String(i * 150)}>
                <SiteIcon name={AUDIENCE_ICONS[i]} className="w-14 h-14 text-rose mb-5" />
                <p className="text-xl font-bold tracking-[-0.01em] text-rose-dark mb-2">{item.title}</p>
                <p className={`text-base ${bodyText}`}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How an order works ── */}
      <section className="py-20 md:py-28 bg-blush/60">
        <div className={PAGE_CONTAINER}>
          <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="section-title font-bold mb-4">{t.orderTitle}</h2>
            <p className={`text-lg ${bodyText}`}>{t.orderIntro}</p>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {orderSteps.map((step, idx) => (
              <li
                key={idx}
                data-aos="fade-up"
                data-aos-delay={String(idx * 150)}
                className="relative flex flex-col rounded-[1.15rem] bg-card p-6 lg:p-7"
              >
                <span className="text-[3.5rem] font-bold leading-none tracking-[-0.04em] text-rose/25 mb-4">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <SiteIcon name={step.icon} className="w-9 h-9 text-rose mb-4" />
                <p className="text-lg font-bold tracking-[-0.01em] text-foreground leading-snug mb-2">{step.title}</p>
                {step.detail ? <p className={`text-sm ${bodyText}`}>{step.detail}</p> : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 md:py-28 bg-background">
        <div className={`${PAGE_CONTAINER} grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-20`}>
          <h2 data-aos="fade-up" className="section-title font-bold lg:sticky lg:top-32 self-start">
            {t.faqTitle}
          </h2>
          <div data-aos="fade-up" data-aos-delay="150" className="border-t border-border">
            {faqItems.map((item) => (
              <details key={item.question} className="group border-b border-border">
                <summary className="cursor-pointer list-none py-5 md:py-6 flex items-center justify-between gap-6">
                  <span className="font-bold tracking-[-0.01em] text-foreground text-start text-lg md:text-xl group-hover:text-rose-dark transition-colors">
                    {item.question}
                  </span>
                  <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose text-white text-xl leading-none" aria-hidden>
                    +
                  </span>
                </summary>
                <div className={`pb-6 pe-14 text-base ${bodyText}`}>{item.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Guides Section */}
      <LatestGuidesSection posts={latestGuides} copy={t} blog={tBlog} locale={locale} />

    </main>
  );
}
