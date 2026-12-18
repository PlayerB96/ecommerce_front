"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** En home: transparente arriba / sólido al scrollear. En el resto: siempre sólido. */
export function useHeaderSolid() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isHome) return;

    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return !isHome || scrolled;
}
