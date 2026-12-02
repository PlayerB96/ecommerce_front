import type { Product } from "@/entities/product";
import { QuickAdd } from "@/features/catalog/components/QuickAdd";
import {
  colorCount,
  getDiscountPercent,
  getQuickAddMode,
  isSoldOut,
} from "@/features/catalog/lib/variants";
import { Price } from "@/shared/ui/Price";
import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  product: Product;
  /** Muestra el selector de talla rápido (solo en pantallas md o mayores). */
  quickSizes?: boolean;
  sizes?: string;
  priority?: boolean;
};

const badgeClass =
  "absolute left-3 top-3 px-2 py-1 font-sans text-[11px] font-semibold";

export function ProductCard({
  product,
  quickSizes = false,
  sizes = "(max-width: 768px) 50vw, 25vw",
  priority = false,
}: ProductCardProps) {
  const image = product.images[0];
  const href = `/producto/${product.slug}`;
  const soldOut = isSoldOut(product);
  const discount = soldOut ? null : getDiscountPercent(product);
  const mode = getQuickAddMode(product);
  const colors = colorCount(product);
  const showQuickAdd = quickSizes && !soldOut && mode !== "none";

  return (
    <article className="group flex flex-col gap-3">
      <div className="relative overflow-hidden bg-brand-black/[0.04]">
        <Link
          href={href}
          className="relative block aspect-square focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
        >
          {image ? (
            <Image
              src={image.url}
              alt={image.alt}
              fill
              priority={priority}
              sizes={sizes}
              className={`object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none ${
                soldOut ? "opacity-50" : ""
              }`}
            />
          ) : null}
        </Link>

        {soldOut ? (
          <span className={`${badgeClass} bg-brand-white text-brand-black`}>Agotado</span>
        ) : discount ? (
          <span className={`${badgeClass} bg-brand-black text-brand-white`}>-{discount}%</span>
        ) : null}

        {showQuickAdd ? (
          <div className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-brand-white/95 p-3 transition-transform motion-reduce:transition-none md:block md:group-focus-within:translate-y-0 md:group-hover:translate-y-0">
            <QuickAdd
              productId={product.id}
              productName={product.name}
              variants={product.variants ?? []}
              mode={mode as "single" | "sizes"}
            />
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-1">
        <Link
          href={href}
          className="font-sans text-sm font-semibold uppercase tracking-[0.08em] text-brand-black hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
        >
          {product.name}
        </Link>
        <p className="line-clamp-2 font-serif text-sm italic text-brand-black/55">
          {product.shortDescription}
        </p>
        <Price price={product.price} compareAtPrice={product.compareAtPrice} />
        {colors > 1 ? (
          <p className="font-serif text-xs italic text-brand-black/60">
            {colors} colores disponibles
          </p>
        ) : null}
      </div>
    </article>
  );
}