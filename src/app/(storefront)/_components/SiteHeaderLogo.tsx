"use client";

import { useHeaderSolid } from "@/app/(storefront)/_components/useHeaderSolid";
import { brand } from "@/shared/config/brand";
import { env } from "@/shared/config/env";
import Image from "next/image";

export function SiteHeaderLogo() {
  const solid = useHeaderSolid();

  return (
    <span className="relative inline-block">
      <Image
        src={brand.logoWhiteSrc}
        alt={env.siteName}
        width={399}
        height={150}
        className={`h-14 w-auto bg-transparent transition-opacity duration-300 lg:h-16 ${
          solid ? "opacity-0" : "opacity-100"
        }`}
        priority
        unoptimized
      />
      <Image
        src={brand.logoDarkSrc}
        alt=""
        width={399}
        height={150}
        aria-hidden
        className={`pointer-events-none absolute inset-0 h-14 w-auto bg-transparent transition-opacity duration-300 lg:h-16 ${
          solid ? "opacity-100" : "opacity-0"
        }`}
        unoptimized
      />
    </span>
  );
}
