import { z } from "zod";

/** Línea de carrito — shape listo para cablear a Spring cart module. */
export const cartLineSchema = z.object({
  productId: z.string(),
  variantId: z.string(),
  slug: z.string(),
  name: z.string(),
  unitPrice: z.number().nonnegative(),
  compareAtPrice: z.number().nonnegative().optional(),
  currency: z.literal("PEN"),
  quantity: z.number().int().positive(),
  imageUrl: z.string().optional(),
  size: z.string().optional(),
  color: z.string().optional(),
});

export type CartLine = z.infer<typeof cartLineSchema>;

export const cartSchema = z.object({
  lines: z.array(cartLineSchema),
  currency: z.literal("PEN"),
});

export type Cart = z.infer<typeof cartSchema>;

export function cartLineKey(line: Pick<CartLine, "productId" | "variantId">): string {
  return `${line.productId}::${line.variantId}`;
}

export function cartSubtotal(cart: Cart): number {
  return cart.lines.reduce(
    (sum, line) => sum + line.unitPrice * line.quantity,
    0,
  );
}

export function cartCompareSubtotal(cart: Cart): number {
  return cart.lines.reduce((sum, line) => {
    const base = line.compareAtPrice ?? line.unitPrice;
    return sum + base * line.quantity;
  }, 0);
}

export function cartSavings(cart: Cart): number {
  return Math.max(0, cartCompareSubtotal(cart) - cartSubtotal(cart));
}

export function cartItemCount(cart: Cart): number {
  return cart.lines.reduce((sum, line) => sum + line.quantity, 0);
}

export const emptyCart: Cart = {
  lines: [],
  currency: "PEN",
};
