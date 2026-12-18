"use client";

import {
  Check,
  CreditCard,
  Mail,
  ShoppingCart,
  Truck,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

const steps: {
  n: 1 | 2 | 3 | 4;
  label: string;
  Icon: LucideIcon;
}[] = [
  { n: 1, label: "Carrito", Icon: ShoppingCart },
  { n: 2, label: "Correo", Icon: Mail },
  { n: 3, label: "Entrega", Icon: Truck },
  { n: 4, label: "Pago", Icon: CreditCard },
];

type CheckoutStepperProps = {
  /** Paso activo 1–4 */
  current: 1 | 2 | 3 | 4;
};

export function CheckoutStepper({ current }: CheckoutStepperProps) {
  return (
    <ol className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
      {steps.map((step, i) => {
        const active = step.n === current;
        const done = step.n < current;
        const { Icon } = step;

        const content = (
          <span className="group flex items-center gap-2.5">
            <span
              className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
                active
                  ? "ln1-step-ring-active bg-brand-orange text-brand-white"
                  : done
                    ? "bg-brand-cyan text-brand-white"
                    : "bg-brand-black/[0.06] text-brand-black/45"
              }`}
              aria-hidden
            >
              {done ? (
                <Check className="h-4 w-4" strokeWidth={2.5} />
              ) : (
                <Icon className="h-4 w-4" strokeWidth={active ? 2.35 : 1.75} />
              )}
            </span>
            <span
              className={`font-sans text-xs font-medium uppercase tracking-wide transition-colors duration-300 sm:text-sm ${
                active
                  ? "text-brand-black"
                  : done
                    ? "text-brand-black/70"
                    : "text-brand-black/40"
              }`}
            >
              {step.label}
            </span>
          </span>
        );

        const canLink = step.n === 1 || (done && step.n <= 2);

        return (
          <li key={step.n} className="flex items-center gap-2 sm:gap-4">
            {canLink ? (
              <Link
                href={step.n === 1 ? "/carrito" : "/checkout"}
                className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                aria-current={active ? "step" : undefined}
              >
                {content}
              </Link>
            ) : (
              <span aria-current={active ? "step" : undefined}>{content}</span>
            )}
            {i < steps.length - 1 ? (
              <span
                className="relative hidden h-0.5 w-8 overflow-hidden rounded-full bg-brand-black/10 sm:block"
                aria-hidden
              >
                <span
                  className={`absolute inset-y-0 left-0 rounded-full bg-brand-cyan transition-all duration-500 ease-out ${
                    step.n < current ? "w-full" : "w-0"
                  }`}
                />
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
