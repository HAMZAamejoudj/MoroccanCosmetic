"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export type HeroSlideCopy = {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  points: string[];
  primary: { label: string; href: string };
  secondary: { label: string; href: string; external?: boolean };
};

/** Card content for hero slides 2 and 3 (slide 1 keeps the main H1 block). */
export default function HeroSlideContent({ copy, flipArrow }: { copy: HeroSlideCopy; flipArrow: boolean }) {
  return (
    <>
      <p className="eyebrow !text-rose-light mb-5">{copy.eyebrow}</p>
      <p
        className="font-bold text-4xl md:text-5xl lg:text-[3.6rem] leading-[1.08] mb-6 text-white"
        role="heading"
        aria-level={2}
      >
        {copy.title} <span className="hero-accent block font-sans font-bold tracking-tight">{copy.accent}</span>
      </p>
      <p className="text-base md:text-lg text-white/85 leading-relaxed mb-6 max-w-2xl">{copy.text}</p>
      <ul className="flex flex-wrap items-center gap-2 mb-9">
        {copy.points.map((p) => (
          <li
            key={p}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-xs md:text-sm font-semibold text-white"
          >
            <Check className="w-3.5 h-3.5 text-rose-light" strokeWidth={2.5} />
            {p}
          </li>
        ))}
      </ul>
      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <Link
          href={copy.primary.href}
          className="btn-pill"
        >
          {copy.primary.label}
          <ArrowRight className={`w-4 h-4 ${flipArrow ? "rotate-180" : ""}`} />
        </Link>
        {copy.secondary.external ? (
          <a
            href={copy.secondary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill-outline text-white"
          >
            {copy.secondary.label}
          </a>
        ) : (
          <Link
            href={copy.secondary.href}
            className="btn-pill-outline text-white"
          >
            {copy.secondary.label}
          </Link>
        )}
      </div>
    </>
  );
}
