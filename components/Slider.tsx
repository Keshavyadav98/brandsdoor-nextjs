"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Scroll-snap slider: native swipe on touch, arrow buttons, dot pagination and
 * autoplay that pauses on hover/focus. Item width is controlled by `itemClass`.
 */
export default function Slider({
  children,
  itemClass = "basis-full",
  autoplay = 4500,
  label,
}: {
  children: ReactNode;
  itemClass?: string;
  autoplay?: number | false;
  label: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [paused, setPaused] = useState(false);
  const items = Children.toArray(children);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const total = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(total);
    setPage(Math.min(total - 1, Math.round(el.scrollLeft / el.clientWidth)));
  }, []);

  useEffect(() => {
    measure();
    const el = track.current;
    const ro = new ResizeObserver(measure);
    if (el) ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const scrollTo = useCallback((p: number) => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const target = p < 0 ? max : p * el.clientWidth > max + 4 ? 0 : p * el.clientWidth;
    el.scrollTo({ left: target, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!autoplay || paused || pages < 2) return;
    const id = setTimeout(() => scrollTo(page + 1), autoplay);
    return () => clearTimeout(id);
  }, [autoplay, paused, page, pages, scrollTo]);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={track}
        onScroll={measure}
        className="-mx-3 flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, i) => (
          <div key={i} className={`shrink-0 snap-start px-3 ${itemClass}`}>
            {child}
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollTo(page - 1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-ink-800 transition hover:border-brand-600 hover:bg-brand-600 hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to page ${i + 1}`}
                aria-current={i === page}
                onClick={() => scrollTo(i)}
                className={`h-2 rounded-full transition-all ${i === page ? "w-8 bg-brand-600" : "w-2 bg-slate-300 hover:bg-slate-400"}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollTo(page + 1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-ink-800 transition hover:border-brand-600 hover:bg-brand-600 hover:text-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
