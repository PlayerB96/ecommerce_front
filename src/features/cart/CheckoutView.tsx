"use client";

import { useCart } from "@/features/cart/CartContext";
import { CheckoutStepper } from "@/features/cart/CheckoutStepper";
import { cartLineKey } from "@/features/cart/types";
import { formatPrice } from "@/shared/lib/formatPrice";
import { SITE_MAX_WIDTH } from "@/shared/ui/siteContainer";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

const DISTRICTS = [
  "Lima",
  "Miraflores",
  "San Isidro",
  "Surco",
  "La Molina",
  "San Borja",
  "Barranco",
  "Jesús María",
  "Magdalena",
  "Pueblo Libre",
] as const;

/** Ubicación mock del comprador (pruebas). */
const USER_CITY = "Trujillo";

const PICKUP_STORES = [
  {
    id: "gamarra",
    name: "Trujillo - Gamarra",
    address: "Calle Gamarra 784",
    city: "Trujillo",
    nearest: true,
  },
  {
    id: "liquidadora",
    name: "Trujillo - Liquidadora",
    address: "Jr. Zela 212",
    city: "Trujillo",
    nearest: false,
  },
  {
    id: "zela",
    name: "Trujillo - Zela",
    address: "Jr. Zela 212",
    city: "Trujillo",
    nearest: false,
  },
] as const;

type PickupStoreId = (typeof PICKUP_STORES)[number]["id"];

type Step = "email" | "delivery" | "payment" | "done";

function stepNumber(step: Step): 2 | 3 | 4 {
  if (step === "email") return 2;
  if (step === "delivery") return 3;
  return 4;
}

export function CheckoutView() {
  const { cart, ready, subtotal, savings } = useCart();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [delivery, setDelivery] = useState<"home" | "store">("home");
  const [district, setDistrict] = useState<string>(DISTRICTS[0]);
  const [storeId, setStoreId] = useState<PickupStoreId>(
    PICKUP_STORES.find((s) => s.nearest)?.id ?? PICKUP_STORES[0].id,
  );
  const [orderId] = useState(() => `LN1-${String(Date.now()).slice(-4)}`);
  const selectedStore = PICKUP_STORES.find((s) => s.id === storeId);

  if (!ready) {
    return (
      <div className={`mx-auto w-full ${SITE_MAX_WIDTH} px-4 py-12 sm:px-6`}>
        <p className="text-sm text-brand-black/50">Cargando…</p>
      </div>
    );
  }

  if (cart.lines.length === 0 && step !== "done") {
    return (
      <div className={`mx-auto w-full ${SITE_MAX_WIDTH} px-4 py-12 sm:px-6`}>
        <CheckoutStepper current={2} />
        <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-brand-black/20 bg-brand-white p-10 text-center">
          <p className="text-brand-black/80">No hay productos en el carrito.</p>
          <Link
            href="/"
            className={`mt-4 inline-block font-sans text-sm font-medium text-brand-orange underline underline-offset-4 ${focusRing}`}
          >
            Volver a la tienda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`mx-auto w-full ${SITE_MAX_WIDTH} px-4 py-8 sm:px-6 lg:px-8 lg:py-10`}>
      <CheckoutStepper current={stepNumber(step)} />

      <div className="grid gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:gap-10">
        <section>
          {step === "email" ? (
            <EmailStep
              email={email}
              onEmailChange={setEmail}
              onContinue={() => setStep("delivery")}
            />
          ) : null}

          {step === "delivery" ? (
            <DeliveryStep
              delivery={delivery}
              district={district}
              storeId={storeId}
              onDeliveryChange={setDelivery}
              onDistrictChange={setDistrict}
              onStoreChange={setStoreId}
            />
          ) : null}

          {step === "payment" ? (
            <PaymentStep
              email={email}
              delivery={delivery}
              selectedStore={selectedStore}
              onConfirm={() => setStep("done")}
              onBack={() => setStep("delivery")}
            />
          ) : null}

          {step === "done" ? <DoneStep orderId={orderId} email={email} /> : null}
        </section>

        <aside className="h-fit rounded-2xl border border-brand-black/10 bg-brand-white p-5 shadow-sm lg:sticky lg:top-28">
          <h2 className="font-sans text-lg font-semibold text-brand-black">
            Resumen de compra
          </h2>

          <ul className="mt-4 flex flex-col gap-4">
            {cart.lines.map((line) => (
              <li key={cartLineKey(line)} className="flex gap-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-brand-black/[0.04]">
                  {line.imageUrl ? (
                    <Image
                      src={line.imageUrl}
                      alt={line.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 font-sans text-sm font-medium text-brand-black">
                    {line.name}
                  </p>
                  <p className="mt-0.5 font-sans text-xs text-brand-black/55">
                    {[line.size ? `Talla: ${line.size}` : null, line.color]
                      .filter(Boolean)
                      .join(" · ")}
                    {line.quantity > 1 ? ` · x${line.quantity}` : ""}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-2 border-t border-brand-black/10 pt-4 font-sans text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-brand-black/65">Subtotal</dt>
              <dd className="font-medium">{formatPrice(subtotal)}</dd>
            </div>
            {savings > 0 ? (
              <p className="font-sans text-sm font-medium text-red-600">
                ¡Has ahorrado {formatPrice(savings)}!
              </p>
            ) : null}
            <div className="flex justify-between gap-3 pt-1">
              <dt className="text-base font-semibold">Total</dt>
              <dd className="text-lg font-semibold">{formatPrice(subtotal)}</dd>
            </div>
          </dl>

          {step === "delivery" ? (
            <button
              type="button"
              onClick={() => setStep("payment")}
              className={`mt-5 w-full rounded-xl bg-brand-cyan px-4 py-3.5 font-sans text-sm font-semibold text-brand-white transition-colors duration-200 hover:bg-brand-cyan/85 ${focusRing}`}
            >
              Continuar al pago
            </button>
          ) : null}

          {step === "email" ? (
            <p className="mt-5 font-sans text-xs text-brand-black/45">
              Completa el correo a la izquierda para seguir (opcional en pruebas).
            </p>
          ) : null}
        </aside>
      </div>

      {step === "done" ? (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
          <p className="flex items-center gap-2 font-medium">
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[11px] text-white"
              aria-hidden
            >
              ✓
            </span>
            ¡Pedido confirmado! Tu compra ha sido registrada con el número #{orderId}
          </p>
          <Link
            href="/"
            className={`font-sans text-sm font-semibold text-emerald-800 underline underline-offset-2 ${focusRing}`}
          >
            Ver detalle
          </Link>
        </div>
      ) : null}
    </div>
  );
}

function EmailStep({
  email,
  onEmailChange,
  onContinue,
}: {
  email: string;
  onEmailChange: (v: string) => void;
  onContinue: () => void;
}) {
  return (
    <div className="rounded-2xl border border-brand-black/10 bg-brand-white px-6 py-10 shadow-sm sm:px-10">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <span className="relative mb-5 text-brand-black/70" aria-hidden>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </svg>
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-brand-orange" />
        </span>
        <h1 className="font-sans text-xl font-semibold text-brand-black sm:text-2xl">
          Ingresa tu correo electrónico para continuar
        </h1>
        <p className="mt-2 font-sans text-sm text-brand-black/55">
          Te enviaremos la confirmación de tu compra.
        </p>

        <label className="mt-8 w-full text-left">
          <span className="sr-only">Correo electrónico</span>
          <input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="tu@correo.com"
            autoComplete="email"
            className={`w-full rounded-xl border border-brand-black/15 bg-brand-white px-4 py-3.5 font-sans text-sm text-brand-black placeholder:text-brand-black/35 transition-colors duration-200 hover:border-brand-black/30 ${focusRing}`}
          />
        </label>

        <button
          type="button"
          onClick={onContinue}
          className={`mt-4 w-full rounded-xl bg-brand-cyan px-4 py-3.5 font-sans text-sm font-semibold text-brand-white transition-colors duration-200 hover:bg-brand-cyan/85 ${focusRing}`}
        >
          Continuar
        </button>
        <p className="mt-3 font-sans text-[11px] text-brand-black/40">
          En pruebas puedes continuar sin correo.
        </p>
      </div>
    </div>
  );
}

function DeliveryStep({
  delivery,
  district,
  storeId,
  onDeliveryChange,
  onDistrictChange,
  onStoreChange,
}: {
  delivery: "home" | "store";
  district: string;
  storeId: PickupStoreId;
  onDeliveryChange: (v: "home" | "store") => void;
  onDistrictChange: (v: string) => void;
  onStoreChange: (v: PickupStoreId) => void;
}) {
  const cardBase =
    "relative flex flex-col items-start gap-3 rounded-2xl border bg-brand-white p-5 text-left transition-colors duration-200";

  return (
    <div>
      <h1 className="font-sans text-2xl font-semibold tracking-tight text-brand-black sm:text-3xl">
        ¿Cómo quieres recibir tu pedido?
      </h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onDeliveryChange("home")}
          className={`${cardBase} ${
            delivery === "home"
              ? "border-brand-orange ring-1 ring-brand-orange/40"
              : "border-brand-black/12 hover:border-brand-black/25"
          } ${focusRing}`}
        >
          {delivery === "home" ? (
            <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange text-[10px] font-bold text-brand-black">
              ✓
            </span>
          ) : null}
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M3 7h13l4 4v6H3V7z" />
            <path d="M16 7v4h4" />
            <circle cx="7.5" cy="17.5" r="1.5" />
            <circle cx="16.5" cy="17.5" r="1.5" />
          </svg>
          <span className="font-sans text-sm font-semibold">Envío a domicilio</span>
          <span className="font-sans text-xs text-brand-black/55">
            Recíbelo en la dirección que indiques
          </span>
        </button>

        <button
          type="button"
          onClick={() => onDeliveryChange("store")}
          className={`${cardBase} ${
            delivery === "store"
              ? "border-brand-orange ring-1 ring-brand-orange/40"
              : "border-brand-black/12 hover:border-brand-black/25"
          } ${focusRing}`}
        >
          {delivery === "store" ? (
            <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange text-[10px] font-bold text-brand-black">
              ✓
            </span>
          ) : null}
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M4 10l2-5h12l2 5" />
            <path d="M4 10h16v9H4z" />
            <path d="M9 19v-5h6v5" />
          </svg>
          <span className="font-sans text-sm font-semibold">Recojo en tienda</span>
          <span className="font-sans text-xs text-brand-black/55">
            Retira en la tienda que elijas
          </span>
        </button>
      </div>

      {delivery === "home" ? (
        <div className="mt-6 max-w-sm">
          <label className="font-sans text-sm font-medium text-brand-black">
            Distrito
            <select
              value={district}
              onChange={(e) => onDistrictChange(e.target.value)}
              className={`mt-2 block w-full appearance-none rounded-xl border border-brand-black/15 bg-brand-white px-4 py-3 font-sans text-sm transition-colors duration-200 hover:border-brand-black/30 ${focusRing}`}
            >
              {DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-brand-black/[0.03] px-4 py-3 font-sans text-sm text-brand-black/70">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M3 7h13l4 4v6H3V7z" />
              <path d="M16 7v4h4" />
              <circle cx="7.5" cy="17.5" r="1.5" />
              <circle cx="16.5" cy="17.5" r="1.5" />
            </svg>
            Envío estimado de 2 a 4 días
          </p>
        </div>
      ) : (
        <div className="mt-6">
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-brand-cyan/25 bg-brand-cyan/5 px-4 py-3">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="shrink-0 text-brand-cyan"
              aria-hidden
            >
              <path d="M12 21s7-4.5 7-10a7 7 0 1 0-14 0c0 5.5 7 10 7 10z" />
              <circle cx="12" cy="11" r="2.5" />
            </svg>
            <p className="font-sans text-sm text-brand-black">
              Tu ubicación (prueba):{" "}
              <span className="font-semibold">{USER_CITY}</span>
            </p>
            <span className="font-sans text-xs text-brand-black/50">
              · Mostramos tiendas cercanas
            </span>
          </div>

          <h2 className="mt-5 font-sans text-sm font-semibold text-brand-black">
            Elige una tienda para recojo
          </h2>
          <ul className="mt-3 flex flex-col gap-3">
            {PICKUP_STORES.map((store) => {
              const selected = store.id === storeId;
              return (
                <li key={store.id}>
                  <button
                    type="button"
                    onClick={() => onStoreChange(store.id)}
                    className={`relative flex w-full items-start gap-3 rounded-xl border bg-brand-white px-4 py-3.5 text-left transition-colors duration-200 ${
                      selected
                        ? "border-brand-orange ring-1 ring-brand-orange/35"
                        : "border-brand-black/12 hover:border-brand-black/25"
                    } ${focusRing}`}
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        selected
                          ? "border-brand-orange bg-brand-orange"
                          : "border-brand-black/25"
                      }`}
                      aria-hidden
                    >
                      {selected ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-black" />
                      ) : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-sans text-sm font-semibold text-brand-black">
                          {store.name}
                        </span>
                        {store.nearest ? (
                          <span className="rounded-md bg-brand-orange/15 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wide text-brand-black">
                            Más cercana
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-0.5 block font-sans text-xs text-brand-black/60">
                        {store.address}
                      </span>
                      <span className="mt-0.5 block font-sans text-xs text-brand-black/45">
                        {store.city}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 font-sans text-xs text-brand-black/50">
            Te avisaremos cuando tu pedido esté listo para recojo.
          </p>
        </div>
      )}
    </div>
  );
}

function PaymentStep({
  email,
  delivery,
  selectedStore,
  onConfirm,
  onBack,
}: {
  email: string;
  delivery: "home" | "store";
  selectedStore?: (typeof PICKUP_STORES)[number];
  onConfirm: () => void;
  onBack: () => void;
}) {
  return (
    <div className="rounded-2xl border border-brand-black/10 bg-brand-white px-6 py-10 shadow-sm sm:px-10">
      <h1 className="font-sans text-2xl font-semibold text-brand-black">Pago</h1>
      <p className="mt-2 font-sans text-sm text-brand-black/55">
        Culqi se cableará después. Por ahora puedes simular el pago.
      </p>
      {email ? (
        <p className="mt-4 font-sans text-sm text-brand-black/70">
          Confirmación a: <span className="font-medium">{email}</span>
        </p>
      ) : (
        <p className="mt-4 font-sans text-sm text-brand-black/45">
          Sin correo (modo prueba).
        </p>
      )}
      {delivery === "store" && selectedStore ? (
        <p className="mt-2 font-sans text-sm text-brand-black/70">
          Recojo en:{" "}
          <span className="font-medium">
            {selectedStore.name} · {selectedStore.address}
          </span>
        </p>
      ) : null}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onConfirm}
          className={`rounded-xl bg-brand-cyan px-6 py-3.5 font-sans text-sm font-semibold text-brand-white transition-colors duration-200 hover:bg-brand-cyan/85 ${focusRing}`}
        >
          Confirmar pedido (mock)
        </button>
        <button
          type="button"
          onClick={onBack}
          className={`rounded-xl border border-brand-black/20 px-6 py-3.5 font-sans text-sm font-semibold text-brand-black transition-colors duration-200 hover:bg-brand-black/[0.03] ${focusRing}`}
        >
          Volver
        </button>
      </div>
    </div>
  );
}

function DoneStep({ orderId, email }: { orderId: string; email: string }) {
  return (
    <div className="rounded-2xl border border-brand-black/10 bg-brand-white px-6 py-10 text-center shadow-sm sm:px-10">
      <span
        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-lg text-white"
        aria-hidden
      >
        ✓
      </span>
      <h1 className="mt-4 font-sans text-2xl font-semibold text-brand-black">
        ¡Gracias por tu compra!
      </h1>
      <p className="mt-2 font-sans text-sm text-brand-black/60">
        Pedido <span className="font-semibold text-brand-black">#{orderId}</span>
        {email ? ` · ${email}` : ""}
      </p>
      <Link
        href="/"
        className={`mt-6 inline-block rounded-xl bg-brand-orange px-6 py-3 font-sans text-sm font-semibold text-brand-black transition-colors duration-200 hover:bg-brand-orange/85 ${focusRing}`}
      >
        Seguir comprando
      </Link>
    </div>
  );
}
