"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const slides = [
  { src: "/image1/carousal4_new.jpg", alt: "The Brands Door digital marketing services" },
  { src: "/image/carousal2.jpg", alt: "Website design and development" },
  { src: "/image1/carousal3_new.jpg", alt: "Grow your business online" },
];

const INTERVAL = 5000;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((n: number) => setIndex((n + slides.length) % slides.length), []);

  useEffect(() => {
    if (!playing || hovered) return;
    const id = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(id);
  }, [index, playing, hovered, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="group relative overflow-hidden bg-ink-900"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      {/* banners have text baked in, so keep their full 12:5 frame on every screen */}
      <div className="relative aspect-[12/5] w-full">
        {slides.map((s, i) => (
          <div
            key={s.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              i === index ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          >
            <Image src={s.src} alt={s.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
          </div>
        ))}
      </div>

      {/* arrows */}
      {[
        { dir: -1, label: "Previous slide", Icon: ChevronLeft, pos: "left-3 sm:left-6" },
        { dir: 1, label: "Next slide", Icon: ChevronRight, pos: "right-3 sm:right-6" },
      ].map(({ dir, label, Icon, pos }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          onClick={() => go(index + dir)}
          className={`absolute top-1/2 ${pos} hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink-900 shadow-lg backdrop-blur transition hover:bg-white sm:grid sm:h-12 sm:w-12 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100`}
        >
          <Icon className="h-5 w-5" />
        </button>
      ))}

      {/* progress dots */}
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 scale-75 items-center gap-2 rounded-full bg-ink-900/40 px-3 py-2 backdrop-blur sm:bottom-6 sm:scale-100">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className={`relative h-2 overflow-hidden rounded-full bg-white/40 transition-all duration-300 ${i === index ? "w-10" : "w-2 hover:bg-white/70"}`}
          >
            {i === index && (
              <span
                key={`${index}-${playing && !hovered}`}
                className="absolute inset-y-0 left-0 bg-white"
                style={{
                  width: playing && !hovered ? undefined : "100%",
                  animation: playing && !hovered ? `hero-progress ${INTERVAL}ms linear forwards` : undefined,
                }}
              />
            )}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          className="ml-1 grid h-5 w-5 place-items-center text-white/80 hover:text-white"
        >
          {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
        </button>
      </div>
      <style>{`@keyframes hero-progress { from { width: 0 } to { width: 100% } }`}</style>
    </section>
  );
}
