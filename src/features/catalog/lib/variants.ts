import type { Product, ProductVariant } from "@/entities/product";

/** A partir de cuántas unidades se avisa "pocas unidades". Confirmar con negocio. */
export const LOW_STOCK_THRESHOLD = 5;

/**
 * Cómo se comporta el agregado rápido en la tarjeta:
 * - none: no hay datos de variantes, o hay que elegir color; se decide en el detalle.
 * - single: una sola variante; el botón agrega directo, sin selector.
 * - sizes: varias tallas de un mismo color; se muestra el selector.
 */
export type QuickAddMode = "none" | "single" | "sizes";

export function isSoldOut(product: Product): boolean {
  if (product.availability === "OutOfStock") return true;
  const variants = product.variants;
  return !!variants && variants.length > 0 && variants.every((v) => v.stock === 0);
}

export function colorCount(product: Product): number {
  const colors = (product.variants ?? [])
    .map((v) => v.color)
    .filter((c): c is string => !!c);
  return new Set(colors).size;
}

export function getQuickAddMode(product: Product): QuickAddMode {
  const variants = product.variants ?? [];
  if (variants.length === 0) return "none";
  if (colorCount(product) > 1) return "none";
  return variants.length === 1 ? "single" : "sizes";
}

export function getDiscountPercent(product: Product): number | null {
  const { compareAtPrice, price } = product;
  if (compareAtPrice === undefined || compareAtPrice <= price) return null;
  return Math.round((1 - price / compareAtPrice) * 100);
}

export function isLowStock(variant: ProductVariant): boolean {
  return variant.stock > 0 && variant.stock <= LOW_STOCK_THRESHOLD;
}

export type AvailabilityState = "soldOut" | "preorder" | "low" | "inStock";

/**
 * Texto de disponibilidad para el detalle. Se deriva del stock de las variantes
 * y no solo de product.availability, que puede venir desactualizado.
 */
export function getAvailability(
  product: Product,
  variant?: ProductVariant | null,
): { state: AvailabilityState; label: string } {
  if (isSoldOut(product)) return { state: "soldOut", label: "Agotado" };
  if (product.availability === "PreOrder") {
    return { state: "preorder", label: "Preventa" };
  }
  if (variant && isLowStock(variant)) {
    return { state: "low", label: `Pocas unidades: quedan ${variant.stock}` };
  }
  return { state: "inStock", label: "Disponible" };
}