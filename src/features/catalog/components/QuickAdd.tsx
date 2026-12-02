"use client";

import type { ProductVariant } from "@/entities/product";
import { addToCart } from "@/features/cart/addToCart";
import type { QuickAddMode } from "@/features/catalog/lib/variants";
import { useState } from "react";

type QuickAddProps = {
  productId: string;
  productName: string;
  variants: ProductVariant[];
  mode: Exclude<QuickAddMode, "none">;
};

type Status = "idle" | "adding" | "added" | "error";

export function QuickAdd({ productId, productName, variants, mode }: QuickAddProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    mode === "single" ? (variants[0]?.id ?? null) : null,
  );
  const [status, setStatus] = useState<Status>("idle");

  function select(id: string) {
    setSelectedId(id);
    setStatus("idle");
  }

  async function handleAdd() {
    if (!selectedId) return;
    setStatus("adding");
    try {
      await addToCart({ productId, variantId: selectedId, quantity: 1 });
      setStatus("added");
    } catch {
      setStatus("error");
    }
  }

  const label =
    status === "adding"
      ? "Agregando…"
      : status === "added"
        ? "Agregado"
        : status === "error"
          ? "No se pudo agregar. Reintenta"
          : mode === "sizes" && !selectedId
            ? "Elige tu talla"
            : "Agregar al carrito";

  const single = variants[0];

  return (
    <div className="flex flex-col gap-2">
      {mode === "sizes" ? (
        <fieldset className="flex flex-wrap gap-1.5">
          <legend className="sr-only">Talla de {productName}</legend>
          {variants.map((variant) => {
            const soldOut = variant.stock === 0;
            return (
              <label key={variant.id} className="cursor-pointer">
                <input
                  type="radio"
                  name={`quick-size-${productId}`}
                  value={variant.id}
                  checked={selectedId === variant.id}
                  disabled={soldOut}
                  onChange={() => select(variant.id)}
                  className="peer sr-only"
                />
                <span
                  className="flex h-9 min-w-9 items-center justify-center border border-brand-black/25 px-2 font-sans text-xs font-medium text-brand-black transition-colors hover:border-brand-black peer-checked:border-brand-black peer-checked:bg-brand-black peer-checked:text-brand-white peer-disabled:cursor-not-allowed peer-disabled:border-brand-black/10 peer-disabled:text-brand-black/30 peer-disabled:line-through peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-orange"
                  title={soldOut ? "Agotada" : undefined}
                >
                  {variant.size}
                </span>
              </label>
            );
          })}
        </fieldset>
      ) : single?.size && single.size !== "Única" ? (
        <p className="font-sans text-xs text-brand-black/70">Talla {single.size}</p>
      ) : null}

      <button
        type="button"
        onClick={handleAdd}
        disabled={!selectedId || status === "adding"}
        className="bg-brand-orange px-4 py-2.5 font-sans text-sm font-semibold text-brand-black transition-colors hover:bg-brand-black hover:text-brand-white disabled:cursor-not-allowed disabled:bg-brand-black/10 disabled:text-brand-black/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
      >
        {label}
      </button>
      <p role="status" className="sr-only">
        {status === "added" ? `${productName} agregado al carrito` : ""}
      </p>
    </div>
  );
}