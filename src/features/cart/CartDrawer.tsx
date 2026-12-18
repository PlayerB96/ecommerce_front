"use client";

import { useCart } from "@/features/cart/CartContext";
import { cartLineKey } from "@/features/cart/types";
import { formatPrice } from "@/shared/lib/formatPrice";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

const qtyBtn =
  "px-2.5 py-1 text-sm text-brand-black/70 transition-colors duration-200 hover:bg-brand-black/[0.04] hover:text-brand-black";

const qtyShell =
  "flex items-center overflow-hidden rounded-md border border-brand-black/15";

export function CartDrawer() {
  const {
    cart,
    drawerOpen,
    closeDrawer,
    setQuantity,
    removeItem,
    lastAddedId,
    savings,
  } = useCart();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  const highlight =
    cart.lines.find((line) => cartLineKey(line) === lastAddedId) ??
    cart.lines[cart.lines.length - 1];

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal aria-labelledby="cart-drawer-title">
      <button
        type="button"
        className="absolute inset-0 bg-brand-black/40"
        aria-label="Cerrar carrito"
        onClick={closeDrawer}
      />

      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-brand-white shadow-xl">
        <div className="flex items-center justify-between border-b border-brand-black/10 px-5 py-4">
          <h2
            id="cart-drawer-title"
            className="flex items-center gap-2 font-sans text-base font-semibold text-brand-black"
          >
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[11px] text-white"
              aria-hidden
            >
              ✓
            </span>
            ¡Agregado a tu carrito!
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            className={`rounded-md p-1.5 text-brand-black/50 transition-colors duration-200 hover:bg-brand-black/[0.04] hover:text-brand-black ${focusRing}`}
            aria-label="Cerrar"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.lines.length === 0 ? (
            <p className="text-sm text-brand-black/60">Tu carrito está vacío.</p>
          ) : (
            <ul className="flex flex-col gap-5">
              {cart.lines.map((line) => {
                const key = cartLineKey(line);
                const isNew = key === (highlight ? cartLineKey(highlight) : "");
                return (
                  <li
                    key={key}
                    className={`flex gap-3 rounded-lg ${isNew ? "ring-1 ring-brand-orange/35 ring-offset-2" : ""}`}
                  >
                    <Link
                      href={`/producto/${line.slug}`}
                      onClick={closeDrawer}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-brand-black/[0.04]"
                    >
                      {line.imageUrl ? (
                        <Image
                          src={line.imageUrl}
                          alt={line.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : null}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/producto/${line.slug}`}
                        onClick={closeDrawer}
                        className={`line-clamp-2 font-sans text-sm font-medium text-brand-black transition-colors duration-200 hover:text-brand-orange ${focusRing}`}
                      >
                        {line.name}
                      </Link>
                      <p className="mt-0.5 font-sans text-xs text-brand-black/60">
                        {[line.size ? `Talla: ${line.size}` : null, line.color]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className={qtyShell}>
                          <button
                            type="button"
                            className={`${qtyBtn} ${focusRing}`}
                            aria-label="Disminuir cantidad"
                            onClick={() =>
                              setQuantity(line.productId, line.variantId, line.quantity - 1)
                            }
                          >
                            −
                          </button>
                          <span className="min-w-6 text-center font-sans text-sm tabular-nums">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            className={`${qtyBtn} ${focusRing}`}
                            aria-label="Aumentar cantidad"
                            onClick={() =>
                              setQuantity(line.productId, line.variantId, line.quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="font-sans text-sm font-semibold">
                            {formatPrice(line.unitPrice * line.quantity)}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeItem(line.productId, line.variantId)}
                            className={`mt-1 font-sans text-[11px] text-brand-black/50 underline decoration-brand-black/20 underline-offset-2 transition-colors duration-200 hover:text-brand-orange hover:decoration-brand-orange/50 ${focusRing}`}
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {savings > 0 ? (
            <p className="mt-5 font-sans text-sm font-medium text-red-600">
              ¡Has ahorrado {formatPrice(savings)}!
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2 border-t border-brand-black/10 px-5 py-4">
          <button
            type="button"
            onClick={closeDrawer}
            className={`w-full rounded-lg border border-brand-black/25 bg-brand-white px-4 py-3 font-sans text-sm font-semibold text-brand-black transition-colors duration-200 hover:border-brand-black/50 hover:bg-brand-black/[0.03] ${focusRing}`}
          >
            Seguir comprando
          </button>
          <Link
            href="/carrito"
            onClick={closeDrawer}
            className={`w-full rounded-lg bg-brand-cyan px-4 py-3 text-center font-sans text-sm font-semibold text-brand-white transition-colors duration-200 hover:bg-brand-cyan/85 ${focusRing}`}
          >
            Ver mi carrito
          </Link>
        </div>
      </aside>
    </div>
  );
}
