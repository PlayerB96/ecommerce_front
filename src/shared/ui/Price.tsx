import { formatPrice } from "@/shared/lib/formatPrice";

type PriceProps = {
  price: number;
  compareAtPrice?: number;
  currency?: "PEN";
  size?: "md" | "lg";
};

export function Price({ price, compareAtPrice, currency = "PEN", size = "md" }: PriceProps) {
  const hasDiscount = compareAtPrice !== undefined && compareAtPrice > price;
  const main = size === "lg" ? "text-2xl font-semibold" : "text-base font-medium";

  return (
    <p className="flex flex-wrap items-baseline gap-x-2 font-sans text-brand-black">
      <span className={main}>{formatPrice(price, currency)}</span>
      {hasDiscount ? (
        <>
          <span className="sr-only">Precio anterior</span>
          <s className="text-sm text-brand-black/50">
            {formatPrice(compareAtPrice, currency)}
          </s>
        </>
      ) : null}
    </p>
  );
}