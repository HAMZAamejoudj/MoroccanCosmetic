"use client";

import { MapPin } from "lucide-react";
import { useTranslations } from "@/i18n/useTranslations";
import MoroccoFactoryMap from "@/components/about/MoroccoFactoryMap";

export default function AboutHeroVisual() {
  const t = useTranslations("about");

  return (
    <aside
      className="relative w-full overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/[0.07] p-6 sm:p-8 backdrop-blur-sm"
      aria-label={t.visualAria}
    >
      {/* soft light in the corner of the card */}
      <div
        className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-rose-light/20 blur-3xl"
        aria-hidden
      />

      <div className="relative grid gap-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] sm:items-center">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-rose-light">
            <MapPin className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden />
            {t.visualCountry}
          </p>
          <p className="mt-4 font-bold text-[2rem] sm:text-[2.4rem] tracking-[-0.01em] text-white leading-[1.05]">
            {t.visualCity}
          </p>
          <p className="mt-3 text-[15px] text-white/80 leading-relaxed">
            {t.visualBlurb}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[340px] sm:max-w-none sm:-me-2">
          <MoroccoFactoryMap ariaLabel={t.mapAlt} />
        </div>
      </div>

      <div className="relative mt-6 flex items-center gap-3 border-t border-white/15 pt-5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose text-white">
          <MapPin className="h-4 w-4" strokeWidth={2} aria-hidden />
        </span>
        <p className="text-[15px] font-bold text-white">{t.visualFooter}</p>
      </div>
    </aside>
  );
}
