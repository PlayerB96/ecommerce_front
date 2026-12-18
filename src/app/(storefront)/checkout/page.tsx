import { CheckoutView } from "@/features/cart/CheckoutView";
import { buildNoIndexMetadata } from "@/features/seo/buildMetadata";

export const metadata = buildNoIndexMetadata("Checkout");

export default function CheckoutPage() {
  return <CheckoutView />;
}
