"use client";

import { useCart } from "@/features/cart/CartContext";
import { CheckoutStepper } from "@/features/cart/CheckoutStepper";
import { cartLineKey } from "@/features/cart/types";
import { formatPrice } from "@/shared/lib/formatPrice";
import { SITE_MAX_WIDTH } from "@/shared/ui/siteContainer";
import Image from "next/image";
import Link from "next/link";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

const qtyBtn =
  "px-2.5 py-1 text-sm text-brand-black/70 transition-colors duration-200 hover:bg-brand-black/[0.04] hover:text-brand-black";

const qtyShell =
  "inline-flex items-center overflow-hidden rounded-md border border-brand-black/15";

const btnPrimary =
  "mt-5 block w-full rounded-lg bg-brand-orange px-4 py-3.5 text-center font-sans text-sm font-semibold text-brand-black transition-colors duration-200 hover:bg-brand-orange/85";

const btnSecondary =
  "mt-2 block w-full rounded-lg border border-brand-black/25 bg-brand-white px-4 py-3 text-center font-sans text-sm font-semibold text-brand-black transition-colors duration-200 hover:border-brand-black/50 hover:bg-brand-black/[0.03]";

export function CartPageView() {
  const {
    cart,
    ready,
    itemCount,
    subtotal,
    savings,
    setQuantity,
    removeItem,
  } = useCart();

  if (!ready) {
    return (
      <div className={`mx-auto w-full ${SITE_MAX_WIDTH} px-4 py-12 sm:px-6`}>
        <p className="text-sm text-brand-black/50">Cargando carrito…</p>
      </div>
    );
  }

  return (
    <div className={`mx-auto w-full ${SITE_MAX_WIDTH} px-4 py-8 sm:px-6 lg:px-8 lg:py-10`}>
      <CheckoutStepper current={1} />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:gap-10">
        <section>
          <h1 className="font-sans text-2xl font-semibold tracking-tight text-brand-black sm:text-3xl">
            Tu carrito ({itemCount} {itemCount === 1 ? "producto" : "productos"})
          </h1>

          {cart.lines.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-brand-black/25 p-10 text-center">
              <p className="text-brand-black/80">Tu carrito está vacío.</p>
              <Link
                href="/"
                className={`mt-4 inline-block font-sans text-sm font-medium text-brand-orange underline decoration-brand-orange/40 underline-offset-4 transition-colors duration-200 hover:decoration-brand-orange ${focusRing}`}
              >
                Seguir comprando
              </Link>
            </div>
          ) : (
            <>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[40rem] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-brand-black/15 font-sans text-[11px] font-semibold uppercase tracking-wide text-brand-black/60">
                      <th className="py-3 pr-3 font-semibold">Producto</th>
                      <th className="px-2 py-3 font-semibold">Talla</th>
                      <th className="px-2 py-3 font-semibold">Color</th>
                      <th className="px-2 py-3 font-semibold">Cantidad</th>
                      <th className="px-2 py-3 font-semibold">Eliminar</th>
                      <th className="px-2 py-3 text-right font-semibold">Precio</th>
                      <th className="py-3 pl-2 text-right font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.lines.map((line) => (
                      <tr
                        key={cartLineKey(line)}
                        className="border-b border-brand-black/10 align-middle"
                      >
                        <td className="py-4 pr-3">
                          <div className="flex gap-3">
                            <Link
                              href={`/producto/${line.slug}`}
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
                            <div className="min-w-0">
                              <Link
                                href={`/producto/${line.slug}`}
                                className={`font-sans text-sm font-medium text-brand-black transition-colors duration-200 hover:text-brand-orange ${focusRing}`}
                              >
                                {line.name}
                              </Link>
                              <Link
                                href={`/producto/${line.slug}`}
                                className="mt-1 block font-sans text-xs text-brand-black/50 transition-colors duration-200 hover:text-brand-orange"
                              >
                                Ver detalles →
                              </Link>
                            </div>
                          </div>
                        </td>
                        <td className="px-2 py-4 font-sans text-sm">
                          {line.size ?? "—"}
                        </td>
                        <td className="px-2 py-4 font-sans text-sm">
                          {line.color ?? "—"}
                        </td>
                        <td className="px-2 py-4">
                          <div className={qtyShell}>
                            <button
                              type="button"
                              className={`${qtyBtn} ${focusRing}`}
                              aria-label="Disminuir"
                              onClick={() =>
                                setQuantity(
                                  line.productId,
                                  line.variantId,
                                  line.quantity - 1,
                                )
                              }
                            >
                              −
                            </button>
                            <span className="min-w-7 text-center text-sm tabular-nums">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              className={`${qtyBtn} ${focusRing}`}
                              aria-label="Aumentar"
                              onClick={() =>
                                setQuantity(
                                  line.productId,
                                  line.variantId,
                                  line.quantity + 1,
                                )
                              }
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="px-2 py-4">
                          <button
                            type="button"
                            onClick={() =>
                              removeItem(line.productId, line.variantId)
                            }
                            className={`rounded-md p-1.5 text-brand-black/40 transition-colors duration-200 hover:bg-brand-black/[0.04] hover:text-brand-orange ${focusRing}`}
                            aria-label={`Eliminar ${line.name}`}
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                              <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                            </svg>
                          </button>
                        </td>
                        <td className="px-2 py-4 text-right font-sans text-sm">
                          {formatPrice(line.unitPrice)}
                        </td>
                        <td className="py-4 pl-2 text-right font-sans text-sm font-semibold">
                          {formatPrice(line.unitPrice * line.quantity)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {savings > 0 ? (
                <p className="mt-4 flex items-center gap-2 font-sans text-sm font-medium text-brand-orange">
                  <span aria-hidden>◆</span>
                  ¡Ahorras {formatPrice(savings)} en tu compra!
                </p>
              ) : null}
            </>
          )}
        </section>

        <aside className="h-fit rounded-xl border border-brand-black/10 bg-brand-white p-5 lg:sticky lg:top-28">
          <h2 className="font-sans text-lg font-semibold text-brand-black">
            Resumen de compra
          </h2>
          <dl className="mt-4 space-y-3 font-sans text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-brand-black/70">
                Subtotal ({itemCount} {itemCount === 1 ? "producto" : "productos"})
              </dt>
              <dd className="font-medium">
                {formatPrice(savings > 0 ? subtotal + savings : subtotal)}
              </dd>
            </div>
            {savings > 0 ? (
              <div className="flex justify-between gap-3 text-brand-orange">
                <dt>Descuento</dt>
                <dd className="font-medium">− {formatPrice(savings)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between gap-3">
              <dt className="text-brand-black/70">Envío</dt>
              <dd className="text-brand-black/50">Aún no se calcula</dd>
            </div>
            <div className="flex justify-between gap-3 border-t border-brand-black/10 pt-3">
              <dt className="text-base font-semibold">Total</dt>
              <dd className="text-xl font-semibold">{formatPrice(subtotal)}</dd>
            </div>
          </dl>

          <Link
            href="/checkout"
            className={`${btnPrimary} ${
              cart.lines.length === 0 ? "pointer-events-none opacity-40" : ""
            } ${focusRing}`}
          >
            Continuar
          </Link>
          <Link href="/" className={`${btnSecondary} ${focusRing}`}>
            Seguir comprando
          </Link>
          <p className="mt-5 flex items-center gap-2 font-sans text-xs text-brand-black/55">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M4 12a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-1v-7h3M4 12v5a2 2 0 0 0 2 2h1v-7H4" />
              <path d="M12 19v2a2 2 0 0 0 2 2h1" />
            </svg>
            ¿Necesitas ayuda? Escríbenos al 01 612 962
          </p>
        </aside>
      </div>
    </div>
  );
}
