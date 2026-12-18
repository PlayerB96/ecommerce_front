import type { AddCartItemInput } from "@/features/cart/CartContext";

/** Payload para agregar al carrito (cliente). Preferir `useCart().addItem`. */
export type AddToCartInput = AddCartItemInput;
