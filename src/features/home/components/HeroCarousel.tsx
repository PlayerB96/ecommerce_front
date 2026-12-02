"use client";

import type { HeroSlide } from "@/mocks/home";
import { Chevron } from "@/shared/ui/Chevron";
import { siteContainerClass } from "@/shared/ui/siteContainer";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type HeroCarouselProps = {
  slides: HeroSlide[];
  intervalMs?: number;
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

export function HeroCarousel({ slides, intervalMs = 6000 }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % count),
      intervalMs,
    );
    return () => window.clearInterval(timer);
  }, [paused, count, intervalMs]);

  function go(direction: -1 | 1) {
    setIndex((i) => (i + direction + count) % count);
  }

  if (count === 0) return null;

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados"
      className="relative overflow-hidden bg-brand-black"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="relative aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]"
        aria-live={paused ? "polite" : "off"}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            inert={i !== index}
            className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.imageUrl}
              alt={slide.imageAlt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-brand-black/40" aria-hidden />
            <div className="absolute inset-0 flex items-end pb-16 sm:items-center sm:pb-0">
              <div className={`${siteContainerClass} text-brand-white`}>
                <h2 className="max-w-xl font-sans text-3xl font-semibold tracking-tight sm:text-5xl">
                  {slide.title}
                </h2>
                {slide.subtitle ? (
                  <p className="mt-3 max-w-md font-serif text-base italic text-brand-white/90 sm:text-lg">
                    {slide.subtitle}
                  </p>
                ) : null}
                <Link
                  href={slide.href}
                  className={`mt-6 inline-block bg-brand-orange px-6 py-3 font-sans text-sm font-semibold text-brand-black transition hover:bg-brand-white ${focusRing}`}
                >
                  {slide.ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Anterior"
            className={`absolute left-4 top-9/10 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center bg-brand-white/90 text-brand-black hover:bg-brand-orange sm:flex ${focusRing}`}
          >
            <Chevron dir="left" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Siguiente"
            className={`absolute right-4 top-9/10 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center bg-brand-white/90 text-brand-black hover:bg-brand-orange sm:flex ${focusRing}`}
          >
            <Chevron dir="right" />
          </button>
          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ir a la diapositiva ${i + 1}`}
                aria-current={i === index}
                className={`flex h-8 w-8 items-center justify-center ${focusRing}`}
              >
                <span
                  className={`block h-2.5 w-2.5 rounded-full border border-brand-white ${
                    i === index ? "bg-brand-white" : "bg-transparent"
                  }`}
                />
              </button>
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}