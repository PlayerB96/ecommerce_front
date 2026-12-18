import { SiteFooter } from "@/app/(storefront)/_components/SiteFooter";
import { SiteHeader } from "@/app/(storefront)/_components/SiteHeader";
import { WhatsAppFloat } from "@/app/(storefront)/_components/WhatsAppFloat";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { CartProvider } from "@/features/cart/CartContext";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppFloat phone="51XXXXXXXXX" />
      <CartDrawer />
    </CartProvider>
  );
}
