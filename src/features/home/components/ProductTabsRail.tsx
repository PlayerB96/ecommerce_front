"use client";

import type { Product } from "@/entities/product";
import { ProductCard } from "@/features/catalog/components/ProductCard";
import type { ProductTab } from "@/mocks/home";
import { Chevron } from "@/shared/ui/Chevron";
import { siteContainerClass } from "@/shared/ui/siteContainer";
import Link from "next/link";
import { useId, useRef, useState } from "react";

type ProductTabsRailProps = {
  title: string;
  tabs: ProductTab[];
  products: Product[];
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

export function ProductTabsRail({ title, tabs, products }: ProductTabsRailProps) {
  const uid = useId();
  const [activeId, setActiveId] = useState(tabs[0]?.id);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
  if (!active) return null;

  const visible = products.filter(
    (product) => product.category.slug === active.categorySlug,
  );

  function selectTab(id: string) {
    setActiveId(id);
    scrollerRef.current?.scrollTo({ left: 0 });
  }

  function scrollByCard(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-rail-card]");
    const amount = card ? card.offsetWidth + 16 : el.clientWidth * 0.5;
    el.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  return (
    <section className="bg-brand-white pb-14 sm:pb-16" aria-labelledby={`${uid}-title`}>
      <div className={siteContainerClass}>
        <h2
          id={`${uid}-title`}
          className="text-center font-sans text-xl font-semibold uppercase tracking-[0.18em] text-brand-black sm:text-2xl"
        >
          {title}
        </h2>

        <div className="mt-6 flex items-end justify-between gap-4 border-b border-brand-black/10">
          <div role="tablist" aria-label={title} className="flex gap-6">
            {tabs.map((tab) => {
              const selected = tab.id === active.id;
              return (
                <button
                  key={tab.id}
                  id={`${uid}-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${uid}-panel`}
                  onClick={() => selectTab(tab.id)}
                  className={`-mb-px border-b-2 pb-3 font-sans text-sm font-medium transition-colors ${focusRing} ${
                    selected
                      ? "border-brand-orange text-brand-black"
                      : "border-transparent text-brand-black/50 hover:text-brand-black"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <Link
            href={`/categoria/${active.categorySlug}`}
            className={`pb-3 font-sans text-sm font-medium text-brand-black underline-offset-4 hover:text-brand-orange hover:underline ${focusRing}`}
          >
            Ver todo
          </Link>
        </div>

        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${active.id}`}
          className="relative mt-8"
        >
          {visible.length === 0 ? (
            <p className="py-10 text-center font-serif text-sm italic text-brand-black/60">
              Pronto tendremos productos en esta sección.
            </p>
          ) : (
            <>
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Anterior"
                className={`absolute left-0 top-[35%] z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-brand-black text-brand-white hover:bg-brand-orange hover:text-brand-black lg:flex ${focusRing}`}
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Siguiente"
                className={`absolute right-0 top-[35%] z-10 hidden h-10 w-10 translate-x-1/2 -translate-y-1/2 items-center justify-center bg-brand-black text-brand-white hover:bg-brand-orange hover:text-brand-black lg:flex ${focusRing}`}
              >
                <Chevron dir="right" />
              </button>

              <div
                ref={scrollerRef}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
              >
                {visible.map((product) => (
                  <div
                    key={product.id}
                    data-rail-card
                    className="w-[62%] shrink-0 snap-start sm:w-[34%] lg:w-[23.5%]"
                  >
                    <ProductCard
                      product={product}
                      sizes="(max-width: 640px) 62vw, (max-width: 1024px) 34vw, 24vw"
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}