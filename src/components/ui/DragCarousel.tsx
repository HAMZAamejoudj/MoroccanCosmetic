"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * Horizontal card slider supporting mouse drag, touch/trackpad scroll,
 * optional bottom progress/arrow controls, and optional continuous auto-scroll.
 */
export default function DragCarousel({
  children,
  label = "",
  className = "",
  trackClassName = "",
  arrows = false,
  showControls = false,
  autoScroll = false,
  autoScrollSpeed = 42,
  prevLabel = "Previous",
  nextLabel = "Next",
}: {
  children: ReactNode;
  label?: string;
  className?: string;
  trackClassName?: string;
  /** Show previous / next round buttons beside the line. */
  arrows?: boolean;
  /** Show the bottom scroll bar / handle. */
  showControls?: boolean;
  /** Continuously scroll the track without stopping. */
  autoScroll?: boolean;
  /** Pixels per second when autoScroll is enabled. */
  autoScrollSpeed?: number;
  prevLabel?: string;
  nextLabel?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canScroll, setCanScroll] = useState(true);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const isDraggingRef = useRef(false);

  const isRtl = () => typeof document !== "undefined" && document.documentElement.dir === "rtl";

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanScroll(max > 4);
    const left = Math.abs(el.scrollLeft);
    setProgress(max > 0 ? Math.min(1, left / max) : 0);
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  // Continuous seamless auto-scroll loop
  useEffect(() => {
    if (!autoScroll) return;
    const el = trackRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDraggingRef.current) {
        const setWidth = firstSetRef.current?.offsetWidth ?? 0;
        if (setWidth > 0) {
          carry += autoScrollSpeed * dt;
          const step = Math.trunc(carry);
          if (step >= 1) {
            carry -= step;
            const gap = 20; // matches gap-5
            const loopSpan = setWidth + gap;
            const rtl = isRtl();
            const nextLeft = el.scrollLeft + (rtl ? -step : step);
            if (!rtl && nextLeft >= loopSpan) {
              el.scrollLeft = nextLeft - loopSpan;
            } else if (rtl && Math.abs(nextLeft) >= loopSpan) {
              el.scrollLeft = nextLeft + loopSpan;
            } else {
              el.scrollLeft = nextLeft;
            }
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoScroll, autoScrollSpeed]);

  // Mouse drag on the cards (touch already scrolls natively).
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !trackRef.current) return;
    isDraggingRef.current = true;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = trackRef.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) {
      d.moved = true;
      el.classList.add("is-dragging");
    }
    el.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    isDraggingRef.current = false;
    trackRef.current?.classList.remove("is-dragging");
    window.setTimeout(() => {
      drag.current = null;
    }, 0);
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current?.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // Drag or click on the line under the cards.
  const scrollToRatio = (clientX: number) => {
    const bar = barRef.current;
    const el = trackRef.current;
    if (!bar || !el) return;
    const r = bar.getBoundingClientRect();
    let ratio = (clientX - r.left) / r.width;
    ratio = Math.max(0, Math.min(1, ratio));
    if (isRtl()) ratio = 1 - ratio;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (isRtl() ? -1 : 1) * ratio * max, behavior: "auto" });
  };
  const onBarDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    scrollToRatio(e.clientX);
  };
  const onBarMove = (e: React.PointerEvent) => {
    if (e.buttons === 1) scrollToRatio(e.clientX);
  };

  const page = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = (card ? card.offsetWidth + 20 : el.clientWidth * 0.8) * (isRtl() ? -1 : 1);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onKey = (e: React.KeyboardEvent) => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.8 * (isRtl() ? -1 : 1);
    if (e.key === "ArrowRight") el.scrollBy({ left: step, behavior: "smooth" });
    if (e.key === "ArrowLeft") el.scrollBy({ left: -step, behavior: "smooth" });
  };

  return (
    <div className={className}>
      <div
        ref={trackRef}
        className={`drag-carousel flex gap-5 overflow-x-auto ${
          autoScroll ? "" : "snap-x snap-mandatory scroll-smooth"
        } ${trackClassName}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onKeyDown={onKey}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
      >
        {autoScroll ? (
          <>
            <div ref={firstSetRef} className="flex gap-5 shrink-0">
              {children}
            </div>
            <div className="flex gap-5 shrink-0" aria-hidden>
              {children}
            </div>
          </>
        ) : (
          children
        )}
      </div>

      {showControls && canScroll ? (
        <div className="mt-8 flex items-center gap-6">
          <span className="shrink-0 text-base font-bold text-foreground">{label}</span>
          <div
            ref={barRef}
            className="relative h-[38px] flex-1 cursor-pointer touch-none"
            onPointerDown={onBarDown}
            onPointerMove={onBarMove}
            aria-hidden
          >
            <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-foreground/30" />
            <span
              className="absolute top-0 h-[38px] w-[38px] rounded-full bg-rose shadow-[0_6px_16px_-6px_hsl(var(--rose)/0.8)] transition-[inset-inline-start] duration-150 ease-out"
              style={{ insetInlineStart: `calc(${progress} * (100% - 38px))` }}
            />
          </div>
          {arrows ? (
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => page(-1)}
                disabled={progress <= 0.001}
                aria-label={prevLabel}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground/15 text-foreground transition-colors hover:border-rose hover:bg-rose hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-foreground disabled:hover:border-foreground/15"
              >
                <ArrowLeft className="h-5 w-5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => page(1)}
                disabled={progress >= 0.999}
                aria-label={nextLabel}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground/15 text-foreground transition-colors hover:border-rose hover:bg-rose hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-foreground disabled:hover:border-foreground/15"
              >
                <ArrowRight className="h-5 w-5 rtl:rotate-180" />
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
