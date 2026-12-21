"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import type { BlogPost } from "@/lib/blog-types";
import { useTranslations } from "@/i18n/useTranslations";
import { useLocale } from "@/context/LocaleContext";
import { localizedBlogPost } from "@/lib/blogLocale";
import { localizedPathForLocale } from "@/lib/localeCatalog";
import { PAGE_CONTAINER } from "@/lib/pageContainer";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import DragCarousel from "@/components/ui/DragCarousel";

export type BlogCardPost = Pick<
  BlogPost,
  "slug" | "title" | "excerpt" | "date" | "readingTime" | "image" | "category"
>;

const UI = {
  en: { home: "Home", blog: "Blog", search: "Search the guides", popular: "Popular guides", readMore: "Read more", results: "{n} guides", none: "No guide matches your search.", scroll: "Scroll for more", mins: "mins" },
  fr: { home: "Accueil", blog: "Blog", search: "Rechercher un guide", popular: "Guides populaires", readMore: "Lire la suite", results: "{n} guides", none: "Aucun guide ne correspond à votre recherche.", scroll: "Faites défiler", mins: "min" },
  ar: { home: "الرئيسية", blog: "المدونة", search: "ابحث في الأدلة", popular: "الأدلة الأكثر قراءة", readMore: "اقرأ المزيد", results: "{n} أدلة", none: "لا يوجد دليل يطابق بحثك.", scroll: "اسحب للمزيد", mins: "د" },
} as const;

export default function BlogIndexClient({ posts }: { posts: BlogCardPost[] }) {
  const t = useTranslations("blog");
  const locale = useLocale();
  const ui = UI[locale] ?? UI.en;
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const catLabel = (key: string) =>
    key === "All"
      ? t.categoryAll
      : key === "Production"
        ? t.categoryProduction
        : key === "Ingredients"
          ? t.categoryIngredients
          : key === "Packaging"
            ? t.categoryPackaging
            : key;

  const items = useMemo(
    () =>
      posts.map((p) => {
        const { title, excerpt } = localizedBlogPost(p.slug, t, { title: p.title, excerpt: p.excerpt });
        return { ...p, title, excerpt, href: localizedPathForLocale(`/blog/${p.slug}`, locale) };
      }),
    [posts, t, locale],
  );

  const categories = useMemo(() => {
    const seen: string[] = [];
    for (const p of items) if (!seen.includes(p.category)) seen.push(p.category);
    return seen;
  }, [items]);

  const q = query.trim().toLowerCase();
  const filtering = active !== "All" || q.length > 0;
  const filtered = items.filter(
    (p) =>
      (active === "All" || p.category === active) &&
      (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)),
  );

  const [lead, ...others] = items;
  const popular = others.slice(0, 6);

  return (
    <>
      {/* ── Intro: title left, search right (O&3 Stories) ── */}
      <section className="pt-10 md:pt-14 pb-8">
        <div className={PAGE_CONTAINER}>
          <Breadcrumbs
            items={[
              { label: ui.home, href: localizedPathForLocale("/", locale) },
              { label: ui.blog },
            ]}
          />
          <div data-aos="fade-up" className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="eyebrow">{t.indexEyebrow}</span>
              <h1 className="mt-5 text-[2.3rem] sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.05] tracking-[-0.02em] text-foreground">
                {t.indexTitle}
              </h1>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed max-w-2xl">{t.indexDesc}</p>
            </div>
            <label className="relative lg:col-span-4 lg:col-start-9 block">
              <span className="sr-only">{ui.search}</span>
              <Search className="pointer-events-none absolute start-5 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.search}
                className="h-14 w-full rounded-full bg-card ps-14 pe-5 text-base text-foreground shadow-[0_10px_30px_-12px_hsl(var(--ink)/0.25)] placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-rose"
              />
            </label>
          </div>

          {/* category chips */}
          <div data-aos="fade-up" className="mt-10 flex flex-wrap gap-2">
            {["All", ...categories].map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActive(key)}
                aria-pressed={active === key}
                className={`rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${
                  active === key ? "bg-rose text-white" : "bg-blush-deep/70 text-foreground hover:bg-blush-deep"
                }`}
              >
                {catLabel(key)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filtering ? (
        /* ── Filtered results ── */
        <section className="py-12 md:py-16">
          <div className={PAGE_CONTAINER}>
            <p className="mb-8 text-base font-bold text-foreground" aria-live="polite">
              {ui.results.replace("{n}", String(filtered.length))}
            </p>
            {filtered.length === 0 ? (
              <p className="rounded-[1.15rem] bg-card p-10 text-center text-muted-foreground">{ui.none}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((p, i) => (
                  <StoryCard key={p.slug} post={p} delay={(i % 3) * 150} readMore={ui.readMore} mins={ui.mins} />
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* ── Featured article + popular list ── */}
          {lead ? (
            <section className="py-10 md:py-14">
              <div className={`${PAGE_CONTAINER} grid gap-10 lg:grid-cols-2 lg:gap-14`}>
                <article data-aos="fade-up" className="theme-dark group flex flex-col overflow-hidden rounded-[1.25rem]">
                  <Link href={lead.href} className="img-zoom relative block aspect-square overflow-hidden bg-muted">
                    <span className="photo-pill">
                      {lead.readingTime} {ui.mins}
                    </span>
                    <Image src={lead.image} alt={lead.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
                  </Link>
                  <div className="flex flex-1 flex-col p-7 md:p-9">
                    <p className="text-sm font-bold text-white mb-3">{lead.date}</p>
                    <h2 className="text-2xl md:text-[1.9rem] font-bold leading-tight mb-4">
                      <Link href={lead.href}>{lead.title}</Link>
                    </h2>
                    <p className="text-base text-white/85 leading-relaxed mb-6 line-clamp-3">{lead.excerpt}</p>
                    <Link href={lead.href} className="mt-auto self-start font-bold text-white underline underline-offset-[6px] decoration-2 decoration-rose-light hover:text-rose-light">
                      {ui.readMore}
                    </Link>
                  </div>
                </article>

                <div data-aos="fade-up" data-aos-delay="150">
                  <h2 className="!text-foreground text-2xl md:text-[1.9rem] font-bold pb-4 border-b border-foreground/20">
                    {ui.popular}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                    {popular.map((p, i) => (
                      <article key={p.slug} className="group flex gap-4 border-b border-border py-6">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-muted-foreground mb-2">
                            {p.readingTime} {ui.mins} · {catLabel(p.category)}
                          </p>
                          <h3 className="text-base md:text-[1.05rem] font-bold leading-snug text-foreground mb-3 group-hover:text-rose-dark transition-colors">
                            <Link href={p.href}>{p.title}</Link>
                          </h3>
                          <Link href={p.href} className="text-sm font-bold text-foreground underline underline-offset-4 decoration-2 decoration-rose">
                            {ui.readMore}
                          </Link>
                        </div>
                        {i % 3 === 0 ? (
                          <Link href={p.href} className="img-zoom relative h-20 w-20 shrink-0 overflow-hidden rounded-[0.8rem] bg-muted">
                            <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />
                          </Link>
                        ) : null}
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          {/* ── One slider per category ── */}
          {categories.map((cat) => {
            const list = items.filter((p) => p.category === cat);
            if (list.length === 0) return null;
            return (
              <section key={cat} className="py-14 md:py-20 overflow-hidden">
                <div className={PAGE_CONTAINER}>
                  <div data-aos="fade-up" className="mb-8 flex items-end justify-between gap-6">
                    <h2 className="!text-foreground text-[2rem] md:text-[2.6rem] font-bold leading-tight">{catLabel(cat)}</h2>
                    <button type="button" onClick={() => setActive(cat)} className="btn-pill !min-h-12 !py-3 !text-base shrink-0">
                      {catLabel(cat)}
                    </button>
                  </div>
                  <DragCarousel label={ui.scroll} arrows trackClassName="pb-2 bleed-end">
                    {list.map((p, i) => (
                      <div key={p.slug} className="snap-start shrink-0 w-[78vw] max-w-[22rem] sm:w-[20rem] lg:w-[22rem]">
                        <StoryCard post={p} delay={Math.min(i, 3) * 150} readMore={ui.readMore} mins={ui.mins} />
                      </div>
                    ))}
                  </DragCarousel>
                </div>
              </section>
            );
          })}
        </>
      )}
    </>
  );
}

function StoryCard({
  post,
  delay,
  readMore,
  mins,
}: {
  post: BlogCardPost & { href: string };
  delay: number;
  readMore: string;
  mins: string;
}) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={String(delay)}
      className="group flex h-full flex-col overflow-hidden rounded-[1.15rem] bg-blush-deep/60"
    >
      <Link href={post.href} draggable={false} className="img-zoom relative block aspect-square overflow-hidden bg-muted">
        <span className="photo-pill">
          {post.readingTime} {mins}
        </span>
        <Image src={post.image} alt={post.title} fill sizes="(max-width: 640px) 80vw, 360px" draggable={false} className="object-cover" />
      </Link>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-xs font-bold text-muted-foreground mb-2">{post.date}</p>
        <h3 className="text-lg md:text-xl font-bold leading-snug text-rose-dark mb-3">
          <Link href={post.href} draggable={false}>{post.title}</Link>
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-5">{post.excerpt}</p>
        <Link
          href={post.href}
          draggable={false}
          className="mt-auto self-start text-sm font-bold text-foreground underline underline-offset-4 decoration-2 decoration-rose"
        >
          {readMore}
        </Link>
      </div>
    </article>
  );
}
