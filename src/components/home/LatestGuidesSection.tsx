"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { PAGE_CONTAINER } from "@/lib/pageContainer";
import type { SiteLocale } from "@/i18n/locale";
import type enHomePage from "@/i18n/locales/en/homePage.json";
import type enBlog from "@/i18n/locales/en/blog.json";
import { localizedPath } from "@/lib/localePaths";
import type { LatestGuidePost } from "@/lib/blog-types";
import { localizedBlogPost } from "@/lib/blogLocale";

export type { LatestGuidePost };

export default function LatestGuidesSection({
  posts,
  copy: t,
  blog: tBlog,
  locale,
}: {
  posts: LatestGuidePost[];
  copy: typeof enHomePage;
  blog: typeof enBlog;
  locale: SiteLocale;
}) {
  const flipArrow = locale === "ar";
  const blogIndexHref = localizedPath("/blog", locale);

  if (posts.length === 0) return null;

  const items = posts.map((post) => {
    const { title, excerpt } = localizedBlogPost(post.slug, tBlog, {
      title: post.title,
      excerpt: post.excerpt,
    });
    return { post, title, excerpt, href: localizedPath(`/blog/${post.slug}`, locale) };
  });
  const [lead, ...rest] = items;

  return (
    <section className="theme-dark py-20 md:py-28">
      <div className={PAGE_CONTAINER}>
        <div data-aos="fade-up" className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="eyebrow mb-4">{t.guidesEyebrow}</p>
            <h2 className="section-title font-bold">{t.guidesTitle}</h2>
          </div>
          <Link href={blogIndexHref} className="btn-pill self-start md:self-auto">
            <span>{t.guidesViewAll}</span>
            <ArrowRight className={`w-4 h-4 ${flipArrow ? "rotate-180" : ""}`} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <article data-aos="fade-up" className="theme-light group flex flex-col rounded-[1.25rem] overflow-hidden bg-blush">
            <Link href={lead.href} className="relative aspect-square w-full overflow-hidden bg-muted block">
              <span className="photo-pill">
                {lead.post.readingTime} {t.guidesMinRead}
              </span>
              <Image
                src={lead.post.image}
                alt={lead.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </Link>
            <div className="p-7 md:p-9 flex flex-col flex-1">
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground mb-3">
                <Calendar className="w-4 h-4 text-rose" />
                {lead.post.date}
              </p>
              <p className="text-2xl md:text-[1.75rem] font-bold tracking-tight leading-tight text-rose-dark mb-4">
                <Link href={lead.href}>{lead.title}</Link>
              </p>
              <p className="text-base text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                {lead.excerpt}
              </p>
              <Link
                href={lead.href}
                className="mt-auto inline-flex items-center gap-1.5 font-bold text-foreground underline underline-offset-4 decoration-2 decoration-rose hover:text-rose-dark"
              >
                <span>{t.guidesReadMore}</span>
                <ArrowRight className={`w-4 h-4 ${flipArrow ? "rotate-180" : ""}`} />
              </Link>
            </div>
          </article>

          <div data-aos="fade-up" data-aos-delay="300" className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 content-start">
            {rest.map(({ post, title, excerpt, href }) => (
              <article key={post.slug} className="group flex flex-col">
                <Link
                  href={href}
                  className="relative aspect-square w-full overflow-hidden rounded-[1.25rem] bg-muted block mb-5"
                >
                  <span className="photo-pill">
                    {post.readingTime} {t.guidesMinRead}
                  </span>
                  <Image
                    src={post.image}
                    alt={title}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </Link>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
                  <Clock className="w-3.5 h-3.5 text-rose" />
                  {post.date}
                </p>
                <p className="text-lg font-bold tracking-tight text-white leading-snug mb-2 group-hover:text-rose-light transition-colors">
                  <Link href={href}>{title}</Link>
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
