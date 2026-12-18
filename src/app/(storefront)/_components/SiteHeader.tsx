import { SiteHeaderChrome } from "@/app/(storefront)/_components/SiteHeaderChrome";
import { SiteHeaderLogo } from "@/app/(storefront)/_components/SiteHeaderLogo";
import { listCategories } from "@/features/catalog/api";
import { SITE_MAX_WIDTH } from "@/shared/ui/siteContainer";
import Link from "next/link";

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
    </svg>
  );
}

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

const navLinkClass =
  "whitespace-nowrap font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-current transition-colors hover:text-brand-orange";

export async function SiteHeader() {
  const categories = await listCategories();

  /** Nav completa repartida en mitades equilibradas (incluye Lo nuevo y Servicios). */
  const navItems = [
    { key: "lo-nuevo", href: "/", label: "Lo nuevo" },
    ...categories.map((category) => ({
      key: category.id,
      href: `/categoria/${category.slug}`,
      label: category.name,
    })),
    { key: "servicios", href: "/checkout", label: "Servicios" },
  ];
  const mid = Math.floor(navItems.length / 2);
  const leftNav = navItems.slice(0, mid);
  const rightNav = navItems.slice(mid);

  return (
    <SiteHeaderChrome
      promo={
        <div className="bg-brand-black px-4 py-1.5 text-center text-[11px] tracking-wide text-brand-white sm:text-xs">
          Compra en cuotas sin intereses con tus tarjetas favoritas
        </div>
      }
    >
      <div
        className={`relative mx-auto flex h-[4.5rem] w-full ${SITE_MAX_WIDTH} items-center px-3 sm:px-4 lg:h-20 lg:px-6`}
      >
        {/* Logo centrado absoluto — no se desplaza con el contenido */}
        <Link
          href="/"
          className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
        >
          <SiteHeaderLogo />
        </Link>

        {/* Ala izquierda: no invade el logo (máx. 50% − mitad del logo) */}
        <div className="flex min-w-0 max-w-[calc(50%-5.75rem)] flex-1 items-center gap-3 lg:max-w-[calc(50%-6.5rem)] lg:gap-4">
          <form
            action="/buscar"
            method="get"
            className="hidden w-[9.5rem] shrink-0 items-center gap-2 border-b border-current/40 pb-1 md:flex xl:w-[11rem]"
            role="search"
          >
            <label htmlFor="site-search" className="sr-only">
              Buscar productos
            </label>
            <SearchIcon className="shrink-0 text-current" />
            <input
              id="site-search"
              name="q"
              type="search"
              placeholder="¿Qué estás buscando?"
              className="w-full min-w-0 bg-transparent font-serif text-sm italic text-current placeholder:text-current/45 focus:outline-none"
            />
          </form>

          <nav
            aria-label="Principal izquierda"
            className="hidden min-w-0 flex-1 items-center justify-evenly gap-2 overflow-hidden lg:flex"
          >
            {leftNav.map((item) => (
              <Link key={item.key} href={item.href} className={navLinkClass}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Ala derecha: espejo del izquierdo */}
        <div className="ml-auto flex min-w-0 max-w-[calc(50%-5.75rem)] flex-1 items-center justify-end gap-3 lg:max-w-[calc(50%-6.5rem)] lg:gap-4">
          <nav
            aria-label="Principal derecha"
            className="hidden min-w-0 flex-1 items-center justify-evenly gap-2 overflow-hidden lg:flex"
          >
            {rightNav.map((item) => (
              <Link key={item.key} href={item.href} className={navLinkClass}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Link
              href="/buscar"
              className="text-current hover:text-brand-orange md:hidden"
              aria-label="Buscar"
            >
              <SearchIcon />
            </Link>
            <Link
              href="/cuenta"
              className="text-current hover:text-brand-orange"
              aria-label="Mi cuenta"
            >
              <UserIcon />
            </Link>
            <Link
              href="/carrito"
              className="text-current hover:text-brand-orange"
              aria-label="Carrito"
            >
              <CartIcon />
            </Link>
          </div>
        </div>
      </div>

      {/* Nav móvil debajo del logo */}
      <nav
        aria-label="Categorías móvil"
        className="flex gap-4 overflow-x-auto border-t border-current/10 px-4 py-2 lg:hidden"
      >
        <Link href="/" className={navLinkClass}>
          Lo nuevo
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categoria/${category.slug}`}
            className={navLinkClass}
          >
            {category.name}
          </Link>
        ))}
      </nav>
    </SiteHeaderChrome>
  );
}
