"use client";

import { useHeaderSolid } from "@/app/(storefront)/_components/useHeaderSolid";

type SiteHeaderChromeProps = {
  promo: React.ReactNode;
  children: React.ReactNode;
};

export function SiteHeaderChrome({ promo, children }: SiteHeaderChromeProps) {
  const solid = useHeaderSolid();

  return (
    <header className="sticky top-0 z-50 w-full">
      {promo}
      <div
        className={`border-b transition-[background-color,border-color,color,backdrop-filter] duration-300 ${
          solid
            ? "border-brand-black/10 bg-brand-white/95 text-brand-black backdrop-blur-sm"
            : "border-transparent bg-transparent text-brand-white"
        }`}
      >
        {children}
      </div>
    </header>
  );
}
