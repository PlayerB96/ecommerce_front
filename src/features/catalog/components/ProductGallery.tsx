"use client";

import type { ProductImage } from "@/entities/product";
import { Chevron } from "@/shared/ui/Chevron";
import Image from "next/image";
import { useRef, useState } from "react";

type ProductGalleryProps = {
  images: ProductImage[];
  /** Etiqueta sobre la foto, ej. "-31%" o "Agotado". */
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
    el.scrollTo({ left: next * el.clientWidth, behavior: scrollBehavior() });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <div
          ref={scrollerRef}
          onScroll={onScroll}
          role="group"
          aria-roledescription="carrusel"
          aria-label="Fotos del producto"
          className="flex snap-x snap-mandatory overflow-x-auto bg-brand-black/[0.04] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {badge ? (
          <span className="absolute left-3 top-3 bg-brand-black px-2 py-1 font-sans text-[11px] font-semibold text-brand-white">
            {badge}
          </span>
        ) : null}

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Foto anterior"
              className={`absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center bg-brand-white/90 text-brand-black hover:bg-brand-orange disabled:opacity-40 sm:flex ${focusRing}`}
            >
              <Chevron dir="left" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === count - 1}
              aria-label="Foto siguiente"
              className={`absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center bg-brand-white/90 text-brand-black hover:bg-brand-orange disabled:opacity-40 sm:flex ${focusRing}`}
            >
              <Chevron dir="right" />
            </button>
            <p
              aria-hidden
              className="absolute bottom-3 right-3 bg-brand-black/70 px-2 py-1 font-sans text-xs text-brand-white sm:hidden"
            >
              {index + 1} / {count}
            </p>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <div className="hidden gap-2 sm:flex">
          {images.map((image, i) => (
            <button
              key={`${image.url}-thumb-${i}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === index}
              className={`relative aspect-square w-20 overflow-hidden border-2 ${
                i === index ? "border-brand-black" : "border-transparent hover:border-brand-black/40"
              } ${focusRing}`}
            >
              <Image src={image.url} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
