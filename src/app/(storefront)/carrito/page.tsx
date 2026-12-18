import { CartPageView } from "@/features/cart/CartPageView";
import { buildNoIndexMetadata } from "@/features/seo/buildMetadata";

export const metadata = buildNoIndexMetadata("Carrito");

export default function CartPage() {
  return <CartPageView />;
}
