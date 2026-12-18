"use client";

import { useCart } from "@/features/cart/CartContext";
import Link from "next/link";

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="9" cy="20" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="18" cy="20" r="1.25" fill="currentColor" stroke="none" />
      <path d="M2.5 3h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h9.6a1.5 1.5 0 0 0 1.45-1.1L21 7H6.2" />
    </svg>
  );
}

export function HeaderCartButton() {
  const { itemCount, openDrawer } = useCart();
  const hasItems = itemCount > 0;

  if (!hasItems) {
    return (
      <Link
        href="/carrito"
        className="relative text-current hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
        aria-label="Carrito vacío"
      >
        <CartIcon />
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={openDrawer}
      className="relative text-current hover:text-brand-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
      aria-label={`Carrito, ${itemCount} productos`}
    >
      <CartIcon />
      <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-brand-orange px-1 font-sans text-[10px] font-semibold text-brand-black">
        {itemCount > 99 ? "99+" : itemCount}
      </span>
    </button>
  );
}
