
"use client";

import type { ProductImage } from "@/entities/product";
import { Chevron } from "@/shared/ui/Chevron";
import Image from "next/image";
import { useRef, useState } from "react";

type ProductGalleryProps = {
  images: ProductImage[];
  badge?: string;
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

export function ProductGallery({ images, badge }: ProductGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = images.length;

  function onScroll() {
    const el = scrollerRef.current;
    if (!el || el.clientWidth === 0) return;

    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  function goTo(target: number) {
    const el = scrollerRef.current;
    if (!el) return;

    const next = Math.min(Math.max(target, 0), count - 1);

    el.scrollTo({
      left: next * el.clientWidth,
      behavior: scrollBehavior(),
    });
  }

  if (!count) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-[#f5f5f5] text-sm text-gray-400">
        Imagen no disponible
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-[80px_minmax(0,1fr)]">

      {/* Miniaturas */}
      {count > 1 ? (
        <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col sm:overflow-visible">
          {images.map((image, i) => (
            <button
              key={`${image.url}-thumb-${i}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === index}
              className={`relative aspect-square w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-[#f5f5f5] transition sm:w-full ${
                i === index
                  ? "border-brand-orange"
                  : "border-transparent hover:border-gray-300"
              } ${focusRing}`}
            >
              <Image
                src={image.url}
                alt=""
                fill
                sizes="80px"
                className="object-contain p-1"
              />
            </button>
          ))}
        </div>
      ) : null}

      {/* Imagen principal */}
      <div className="relative order-1 min-w-0 sm:order-2">
        <div
          ref={scrollerRef}
          onScroll={onScroll}
          role="group"
          aria-roledescription="carrusel"
          aria-label="Fotos del producto"
          className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl bg-[#f5f5f5] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, i) => (
            <div
              key={`${image.url}-${i}`}
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`Foto ${i + 1} de ${count}`}
              className="relative aspect-square w-full shrink-0 snap-center"
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                priority={i === 0}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain p-4 transition-transform duration-500 hover:scale-105 sm:p-8"
              />
            </div>
          ))}
        </div>

        {/* Badge */}
        {badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-brand-orange px-3 py-1.5 text-xs font-semibold text-brand-white shadow-sm">
            {badge}
          </span>
        ) : null}

        {/* Flechas */}
        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Foto anterior"
              className={`absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-black shadow-sm transition hover:bg-brand-orange disabled:opacity-40 sm:flex ${focusRing}`}
            >
              <Chevron dir="left" />
            </button>

            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === count - 1}
              aria-label="Foto siguiente"
              className={`absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-black shadow-sm transition hover:bg-brand-orange disabled:opacity-40 sm:flex ${focusRing}`}
            >
              <Chevron dir="right" />
            </button>

            {/* Indicador móvil */}
            <p
              aria-hidden
              className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm sm:hidden"
            >
              {index + 1} / {count}
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}
