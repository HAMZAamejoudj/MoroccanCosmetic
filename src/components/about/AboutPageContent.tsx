"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageSquare,
  Plus,
} from "lucide-react";
import { SiteIcon, type SiteIconName } from "@/components/ui/SiteIcon";
import { businessFacts } from "@/config/businessFacts";
import { getWhatsAppUrl } from "@/config/siteConfig";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { useTranslations } from "@/i18n/useTranslations";
import { useLocale } from "@/context/LocaleContext";
import { localizedPathForLocale } from "@/lib/localeCatalog";
import AboutHeroVisual from "./AboutHeroVisual";
import { aboutImages } from "./aboutImages";
import { getAboutFaqItems } from "./aboutFaq";
import { PAGE_CONTAINER } from "@/lib/pageContainer";
const REGION_PRODUCTS = ["argan-oil", "ghassoul-clay", "rose-water"] as const;
const REGION_ICONS: SiteIconName[] = ["argan-oil", "organic", "botanical-oil"];
const EXPECTATION_ICONS: SiteIconName[] = ["fast-quote", "certified", "low-moq", "quality-verified"];


function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow mb-4">
      {children}
    </p>
  );
}



export default function AboutPageContent() {
  const t = useTranslations("about");
  const tHome = useTranslations("home");
  const locale = useLocale();
  const flip = locale === "ar";
  const faqItems = getAboutFaqItems(t);
  const whatsappUrl = getWhatsAppUrl();
  const processes = t.facilityProcesses;
  const showFacility = processes.length > 0;
  const visitAddress = businessFacts.factoryFullAddress;
  const visitHours = businessFacts.openingHours;

  // O&3 "Our Story" intro: the title in two tones (second half in light rose).
  const titleWords = t.heroTitle.split(" ");
  const cut = Math.ceil(titleWords.length / 2);
  const titleA = titleWords.slice(0, cut).join(" ");
  const titleB = titleWords.slice(cut).join(" ");
  const photos = [
    { src: aboutImages.exportPallet, alt: t.photoExportAlt },
    { src: aboutImages.bulkProduction, alt: t.photoBulkAlt },
    { src: aboutImages.orderPacking, alt: t.photoPackingAlt },
  ];

  return (
    <main className="bg-background">
      <div className="theme-dark">
        {/* ── Intro: big two-tone title, text in the right column ── */}
        <section className="pt-10 md:pt-14 pb-16 md:pb-20">
          <div className={PAGE_CONTAINER}>
            <Breadcrumbs
              items={[
                { label: tHome.navHome, href: localizedPathForLocale("/", locale) },
                { label: tHome.navAbout },
              ]}
            />
            <div data-aos="fade-up" className="mt-10 md:mt-14">
              <SectionEyebrow>{t.heroEyebrow}</SectionEyebrow>
              <h1 className="max-w-5xl text-[2.6rem] sm:text-6xl lg:text-[5.2rem] font-bold leading-[1.02] tracking-[-0.025em]">
                <span className="block text-white">{titleA}</span>
                <span className="block text-rose-light">{titleB}</span>
              </h1>
            </div>
            <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div data-aos="fade-up" data-aos-delay="150" className="lg:col-start-7 lg:col-span-6 xl:col-start-8 xl:col-span-5">
                <p className="text-lg text-white/90 leading-relaxed">{t.heroIntro}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                  <span>{t.heroLinksPrefix || "Explore our"}</span>
                  <Link href={localizedPathForLocale("/products", locale)} className="font-bold text-rose-light hover:underline">
                    {t.linkProducts || "Products"}
                  </Link>
                  <span>•</span>
                  <Link href={localizedPathForLocale("/private-label-moroccan-cosmetics", locale)} className="font-bold text-rose-light hover:underline">
                    {t.linkPrivateLabel || "Private Label"}
                  </Link>
                  <span>•</span>
                  <Link href={localizedPathForLocale("/benefits", locale)} className="font-bold text-rose-light hover:underline">
                    {t.linkBenefits || "Benefits"}
                  </Link>
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <Link href={localizedPathForLocale("/contact", locale)} className="btn-pill">
                    {t.ctaContact}
                    <ArrowRight className={`w-4 h-4 ${flip ? "rotate-180" : ""}`} />
                  </Link>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-pill-outline text-white">
                    {t.ctaWhatsapp}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Big media row (O&3 "Watch our story"): photo + Marrakech map card ── */}
        <section className="pb-20 md:pb-28">
          <div className={`${PAGE_CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch`}>
            <figure data-aos="fade-up" className="lg:col-span-7 media-frame img-zoom aspect-[16/10] lg:aspect-auto lg:min-h-[28rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={aboutImages.bulkProduction} alt={t.photoBulkAlt} className="absolute inset-0 h-full w-full object-cover" />
            </figure>
            <div data-aos="fade-up" data-aos-delay="150" className="lg:col-span-5">
              <AboutHeroVisual />
            </div>
          </div>
        </section>

        {/* ── O&3 "text + several images": location ── */}
        <section className="py-20 md:py-28">
          <div className={`${PAGE_CONTAINER} grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
            <div data-aos="fade-up">
              <SectionEyebrow>{t.locationEyebrow}</SectionEyebrow>
              <h2 className="section-title font-bold mb-6">{t.locationTitle}</h2>
              <p className="text-lg text-white/85 leading-relaxed mb-8">{t.locationBody}</p>
              <ul className="border-t border-border">
                {t.regions.map((region, idx) => (
                  <li key={region.title} className="flex gap-4 py-5 border-b border-border">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-rose-light">
                      <SiteIcon name={REGION_ICONS[idx] ?? "argan-oil"} className="h-6 w-6" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-lg text-white mb-1">{region.title}</h3>
                      <p className="text-base text-white/80 leading-relaxed">{region.line}</p>
                      {REGION_PRODUCTS[idx] ? (
                        <Link
                          href={localizedPathForLocale(`/products/${REGION_PRODUCTS[idx]}`, locale)}
                          className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-rose-light hover:underline"
                        >
                          {locale === "fr" ? "Explorer ce produit" : locale === "ar" ? "استكشاف هذا المنتج" : "Explore product"}
                          <ArrowRight className={`w-3.5 h-3.5 ${flip ? "rotate-180" : ""}`} />
                        </Link>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            {/* scattered photo collage */}
            <div className="relative h-[26rem] sm:h-[32rem] lg:h-[36rem]">
              <figure data-aos="fade-up" className="media-frame img-zoom absolute top-0 start-[8%] w-[48%] aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photos[0].src} alt={photos[0].alt} className="absolute inset-0 h-full w-full object-cover" />
              </figure>
              <figure data-aos="fade-up" data-aos-delay="300" className="media-frame img-zoom absolute top-[12%] end-0 w-[40%] aspect-[3/4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photos[1].src} alt={photos[1].alt} className="absolute inset-0 h-full w-full object-cover" />
              </figure>
              <figure data-aos="fade-up" data-aos-delay="600" className="media-frame img-zoom absolute bottom-0 start-0 w-[52%] aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photos[2].src} alt={photos[2].alt} className="absolute inset-0 h-full w-full object-cover" />
              </figure>
            </div>
          </div>
        </section>

        {/* ── text + image (photo to the screen edge): facility process ── */}
        {showFacility ? (
          <section className="py-20 md:py-28">
            <div className={`${PAGE_CONTAINER} grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
              <figure data-aos="fade-up" className="media-frame bleed-start aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[30rem]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={aboutImages.orderPacking} alt={t.photoPackingAlt} className="absolute inset-0 h-full w-full object-cover" />
              </figure>
              <div data-aos="fade-up" data-aos-delay="150">
                <SectionEyebrow>{t.facilityEyebrow}</SectionEyebrow>
                <h2 className="section-title font-bold mb-5">{t.facilityTitle}</h2>
                <p className="text-lg text-white/85 leading-relaxed mb-8">{t.facilityIntro}</p>
                <ol className="border-t border-border">
                  {processes.map((step, idx) => (
                    <li key={step.title} className="flex gap-5 py-5 border-b border-border">
                      <span className="text-3xl font-bold leading-none tracking-[-0.03em] text-rose-light/70 tabular-nums w-10 shrink-0" aria-hidden>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-bold text-lg text-white mb-1">{step.title}</h3>
                        <p className="text-base text-white/80 leading-relaxed">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            {businessFacts.facilityPhotos.length > 0 ? (
              <div className={`${PAGE_CONTAINER} mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5`}>
                {businessFacts.facilityPhotos.map((photo, i) => (
                  <figure key={photo.file} data-aos="fade-up" data-aos-delay={String(i * 150)} className="rounded-[1.15rem] overflow-hidden bg-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.file} alt={photo.alt} className="w-full aspect-[4/3] object-cover" />
                    <figcaption className="p-4 text-sm text-white/80">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}
          </section>
        ) : null}

        {/* ── What you can expect (cards one after another, like O&3 related items) ── */}
        <section className="py-20 md:py-28">
          <div className={PAGE_CONTAINER}>
            <div data-aos="fade-up" className="max-w-2xl mb-12">
              <SectionEyebrow>{t.promiseEyebrow}</SectionEyebrow>
              <h2 className="section-title font-bold">{t.promiseTitle}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {t.expectations.map((item, idx) => (
                <article
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={String(idx * 300)}
                  className="flex h-full flex-col rounded-[1.15rem] bg-card p-7"
                >
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-rose text-white">
                    <SiteIcon name={EXPECTATION_ICONS[idx] ?? "fast-quote"} className="h-7 w-7" />
                  </span>
                  <h3 className="font-bold text-xl text-white mb-2">{item.title}</h3>
                  <p className="text-base text-white/80 leading-relaxed">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Visit (O&3 centred CTA) ── */}
        <section className="py-20 md:py-28 border-t border-border">
          <div data-aos="fade-up" className={`${PAGE_CONTAINER} max-w-3xl mx-auto text-center`}>
            <h2 className="!text-white text-3xl md:text-[2.6rem] font-bold leading-[1.1] mb-5">{t.visitTitle}</h2>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">{t.visitBody}</p>
            {visitAddress || visitHours ? (
              <dl className="mx-auto mb-10 max-w-xl space-y-4 rounded-[1.15rem] bg-card p-6 md:p-8 text-start text-base">
                {visitAddress ? (
                  <div className="flex gap-3">
                    <MapPin className="h-5 w-5 text-rose-light shrink-0 mt-0.5" aria-hidden />
                    <div>
                      <dt className="font-bold text-white mb-1">{t.visitAddressLabel}</dt>
                      <dd className="text-white/80 leading-relaxed">{visitAddress}</dd>
                    </div>
                  </div>
                ) : null}
                {visitHours ? (
                  <div className="flex gap-3">
                    <Clock className="h-5 w-5 text-rose-light shrink-0 mt-0.5" aria-hidden />
                    <div>
                      <dt className="font-bold text-white mb-1">{t.visitHoursLabel}</dt>
                      <dd className="text-white/80">{visitHours}</dd>
                    </div>
                  </div>
                ) : null}
              </dl>
            ) : null}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href={localizedPathForLocale("/contact", locale)} className="btn-pill">
                {t.ctaContact}
              </Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-pill-light">
                <MessageSquare className="w-4 h-4" />
                {t.ctaWhatsapp}
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ── FAQ ── */}
      <section className="py-20 md:py-28 bg-background">
        <div className={`${PAGE_CONTAINER} grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-20`}>
          <div data-aos="fade-up" className="lg:sticky lg:top-32 self-start">
            <SectionEyebrow>{t.faqEyebrow}</SectionEyebrow>
            <h2 className="section-title font-bold">{t.faqTitle}</h2>
            <p className="mt-6 text-base text-muted-foreground">
              {t.faqStillQuestions}{" "}
              <Link href={localizedPathForLocale("/contact", locale)} className="font-bold text-rose-dark underline underline-offset-4">
                {t.faqContactLink}
              </Link>
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="150" className="border-t border-border">
            {faqItems.map((item) => (
              <details key={item.question} className="group border-b border-border">
                <summary className="cursor-pointer list-none py-5 md:py-6 flex items-center justify-between gap-6">
                  <h3 className="font-bold text-lg md:text-xl text-foreground text-start group-hover:text-rose-dark transition-colors">
                    {item.question}
                  </h3>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose text-white transition-transform duration-300 group-open:rotate-45">
                    <Plus className="w-4 h-4" aria-hidden />
                  </span>
                </summary>
                <div className="pb-6 pe-14 text-base text-muted-foreground leading-relaxed">{item.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
