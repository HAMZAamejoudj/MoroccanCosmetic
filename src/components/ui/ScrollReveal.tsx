"use client";

import { useEffect } from "react";

/**
 * O&3-style scroll animations (same behaviour as AOS "fade-up", 600 ms, ease-in-out).
 * Any element with `data-aos="fade-up|fade-in|fade-left|fade-right|zoom-in"` animates in once
 * when it enters the viewport. `data-aos-delay="150"` staggers items (50 ms steps up to 1200).
 * Content stays visible if JavaScript is off or the visitor prefers reduced motion.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    root.classList.add("aos-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("aos-animate");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const watch = (scope: ParentNode) => {
      scope.querySelectorAll<HTMLElement>("[data-aos]:not(.aos-animate)").forEach((el) => io.observe(el));
    };
    watch(document);

    // Pages rendered after navigation (client routing) get picked up too.
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches("[data-aos]")) io.observe(n);
            watch(n);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
