"use client";

import type { Product } from "@/entities/product";
import { useCart } from "@/features/cart/CartContext";
import { getAvailability, isSoldOut } from "@/features/catalog/lib/variants";
import { Price } from "@/shared/ui/Price";
import { useEffect, useRef, useState } from "react";

type ProductPurchaseProps = {
  product: Product;
};

type Status = "idle" | "adding" | "added" | "error";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

const chipClass =
  "flex h-11 min-w-11 items-center justify-center rounded-lg border border-brand-black/20 px-3 font-sans text-sm font-medium text-brand-black transition-colors duration-200 hover:border-brand-black/45 hover:bg-brand-black/[0.03] peer-checked:border-brand-black peer-checked:bg-brand-black peer-checked:text-brand-white peer-disabled:cursor-not-allowed peer-disabled:border-brand-black/10 peer-disabled:bg-transparent peer-disabled:text-brand-black/30 peer-disabled:line-through peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-orange";

const markerColor = {
  soldOut: "bg-brand-black/40",
  low: "bg-brand-orange",
  preorder: "bg-brand-cyan",
  inStock: "bg-brand-cyan",
} as const;

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const { addItem } = useCart();
  const variants = product.variants ?? [];
  const hasVariants = variants.length > 0;
  const colors = Array.from(
    new Set(variants.map((v) => v.color).filter((c): c is string => !!c)),
  );
  const defaultColor =
    colors.find((c) => variants.some((v) => v.color === c && v.stock > 0)) ??
    colors[0] ??
    null;

  const [color, setColor] = useState<string | null>(defaultColor);
  const [variantId, setVariantId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [needsChoice, setNeedsChoice] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(true);

  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setCtaVisible(entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visible = colors.length > 0 ? variants.filter((v) => v.color === color) : variants;
  const onlyVariant = visible.length === 1 && visible[0].stock > 0 ? visible[0] : null;
  const selected = visible.find((v) => v.id === variantId) ?? onlyVariant;

  const soldOut = isSoldOut(product);
  const colorSoldOut = !soldOut && visible.length > 0 && visible.every((v) => v.stock === 0);
  const blocked = soldOut || colorSoldOut;
  const availability = getAvailability(product, selected);

  function pickColor(next: string) {
    setColor(next);
    setVariantId(null);
    setNeedsChoice(false);
    setStatus("idle");
  }

  function pickVariant(id: string) {
    setVariantId(id);
    setNeedsChoice(false);
    setStatus("idle");
  }

  function handleAdd() {
    if (blocked || status === "adding") return;
    if (hasVariants && !selected) {
      setNeedsChoice(true);
      const group = fieldsetRef.current;
      if (group) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        group.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        group.focus({ preventScroll: true });
      }
      return;
    }
    setStatus("adding");
    try {
      const variantId = selected?.id ?? product.sku ?? product.id;
      addItem({
        productId: product.id,
        variantId,
        slug: product.slug,
        name: product.name,
        unitPrice: product.price,
        compareAtPrice: product.compareAtPrice,
        currency: product.currency,
        imageUrl: product.images[0]?.url,
        size: selected?.size,
        color: selected?.color ?? color ?? undefined,
        quantity: 1,
      });
      setStatus("added");
    } catch {
      setStatus("error");
    }
  }

  const label = soldOut
    ? "Agotado"
    : colorSoldOut
      ? "Agotado en este color"
      : status === "adding"
        ? "Agregando…"
        : status === "added"
          ? "Agregado al carrito"
          : status === "error"
            ? "No se pudo agregar. Reintenta"
            : "Agregar al carrito";

  const buttonClass =
    "rounded-xl bg-brand-orange px-6 py-3.5 font-sans text-sm font-semibold text-brand-black transition-colors duration-200 hover:bg-brand-orange/85 disabled:cursor-not-allowed disabled:bg-brand-black/10 disabled:text-brand-black/50 " +
    focusRing;

  const showBar = !ctaVisible && !blocked;
  const sizeLabel = selected?.size && selected.size !== "Única" ? `Talla ${selected.size}` : null;

  return (
    <div className="flex flex-col gap-6">
      <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />

      {colors.length > 1 ? (
        <fieldset className="flex flex-col gap-2">
          <legend className="font-sans text-sm font-semibold text-brand-black">
            Color: <span className="font-normal">{color}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => (
              <label key={c} className="cursor-pointer">
                <input
                  type="radio"
                  name="product-color"
                  value={c}
                  checked={color === c}
                  onChange={() => pickColor(c)}
                  className="peer sr-only"
                />
                <span className={chipClass}>{c}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      {visible.length > 1 ? (
        <fieldset ref={fieldsetRef} tabIndex={-1} className="flex flex-col gap-2 outline-none">
          <legend className="font-sans text-sm font-semibold text-brand-black">Talla</legend>
          <div className="flex flex-wrap gap-2">
            {visible.map((variant) => (
              <label key={variant.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="product-size"
                  value={variant.id}
                  checked={selected?.id === variant.id}
                  disabled={variant.stock === 0}
                  onChange={() => pickVariant(variant.id)}
                  className="peer sr-only"
                />
                <span
                  className={chipClass}
                  title={variant.stock === 0 ? "Agotada" : undefined}
                >
                  {variant.size ?? variant.color}
                </span>
              </label>
            ))}
          </div>
          {needsChoice ? (
            <p role="alert" className="border-l-2 border-brand-orange pl-2 font-sans text-sm text-brand-black">
              Elige una talla para continuar.
            </p>
          ) : null}
        </fieldset>
      ) : sizeLabel ? (
        <p className="font-sans text-sm text-brand-black">{sizeLabel}</p>
      ) : null}

      <p role="status" className="flex items-center gap-2 font-sans text-sm text-brand-black">
        <span className={`h-2 w-2 rounded-full ${markerColor[availability.state]}`} aria-hidden />
        {availability.label}
      </p>

      <div ref={ctaRef} className="flex flex-col gap-3">
        <button type="button" onClick={handleAdd} disabled={blocked || status === "adding"} className={`w-full ${buttonClass}`}>
          {label}
        </button>
      </div>

      {showBar ? (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-brand-black/10 bg-brand-white py-3 pl-4 pr-20 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
          <div className="min-w-0">
            <Price price={product.price} compareAtPrice={product.compareAtPrice} />
            {sizeLabel ? (
              <p className="font-sans text-xs text-brand-black/70">{sizeLabel}</p>
            ) : null}
          </div>
          <button type="button" onClick={handleAdd} disabled={status === "adding"} className={`shrink-0 ${buttonClass}`}>
            {status === "added" ? "Agregado" : status === "adding" ? "Agregando…" : "Agregar"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
