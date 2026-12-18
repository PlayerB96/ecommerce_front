import Link from "next/link";

const steps = [
  { n: 1, label: "Carrito", href: "/carrito" },
  { n: 2, label: "Correo", href: "/checkout" },
  { n: 3, label: "Entrega", href: "/checkout" },
  { n: 4, label: "Pago", href: "/checkout" },
] as const;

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
        const content = (
          <span className="flex items-center gap-2">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full font-sans text-sm font-semibold ${
                active
                  ? "bg-brand-orange text-brand-black"
                  : done
                    ? "bg-brand-cyan text-brand-white"
                    : "bg-brand-black/10 text-brand-black/50"
              }`}
            >
              {done ? "✓" : step.n}
            </span>
            <span
              className={`font-sans text-xs font-medium uppercase tracking-wide sm:text-sm ${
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

        return (
          <li key={step.n} className="flex items-center gap-2 sm:gap-4">
            {step.n === 1 || (step.n < current && step.n <= 2) ? (
              <Link
                href={step.n === 1 ? "/carrito" : "/checkout"}
                className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              >
                {content}
              </Link>
            ) : (
              content
            )}
            {i < steps.length - 1 ? (
              <span className="hidden h-px w-8 bg-brand-black/15 sm:block" aria-hidden />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
