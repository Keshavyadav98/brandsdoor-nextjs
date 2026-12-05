"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { src: "/image/banner-digital-marketing-company.png", alt: "BrandsDoor digital marketing company – SEO, branding, web development and more" },
  { src: "/image/banner-social-ads-experts.png", alt: "BrandsDoor social media and digital ads experts – Meta, Google, LinkedIn and YouTube Ads" },
  { src: "/image/banner-social-media-marketing.png", alt: "BrandsDoor social media marketing services" },
  { src: "/image/banner-digital-marketing-expert.png", alt: "BrandsDoor digital marketing expert – 360 degree solutions" },
];

const INTERVAL = 5000;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((n: number) => setIndex((n + slides.length) % slides.length), []);

  useEffect(() => {
    if (hovered) return;
    const id = setTimeout(() => go(index + 1), INTERVAL);
    return () => clearTimeout(id);
  }, [index, hovered, go]);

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
      {/* banners have text baked in, so keep their full ~3:1 frame on every screen */}
      <div className="relative aspect-[2164/727] w-full">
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

    </section>
  );
}
