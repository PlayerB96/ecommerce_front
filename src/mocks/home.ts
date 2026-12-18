/**
 * Contenido del Home que hoy vive en mocks.
 * Cuando exista backend: heroSlides y serviceHighlights deberían venir de
 * campañas/CMS, y categoryImages del campo imageUrl de Category.
 */

export type HeroSlide = {
    id: string;
    title: string;
    subtitle?: string;
    ctaLabel: string;
    href: string;
    imageUrl: string;
    imageAlt: string;
  };
  
  export type CategoryImage = {
    imageUrl: string;
    imageAlt: string;
  };
  
  export type ProductTab = {
    id: string;
    label: string;
    categorySlug: string;
  };
  
  export type ServiceHighlight = {
    id: string;
    title: string;
    description: string;
  };
  
  export const heroSlides: HeroSlide[] = [
    {
      id: "hero-novedades",
      title: "Novedades de temporada",
      subtitle: "Prendas, calzado y accesorios. Precios en soles y compra segura.",
      ctaLabel: "Ver novedades",
      href: "/",
      imageUrl: "/home/hero-banner.jpg",
      imageAlt: "Selección de moda de la nueva temporada",
    },
  ];
  
  /** Clave = slug de la categoría. */
  export const categoryImages: Record<string, CategoryImage> = {
    hombre: {
      imageUrl:
        "https://www.lanumero1.com.pe/cdn/shop/files/todo-para-hombre.jpg",
      imageAlt: "Camisa Oxford slim azul claro",
    },
    mujer: {
      imageUrl:
        "https://www.lanumero1.com.pe/cdn/shop/files/todo-para-mujer.jpg",
      imageAlt: "Blusa de seda lisa blanca",
    },
    "mujer-talla-grande": {
      imageUrl:
        "https://www.lanumero1.com.pe/cdn/shop/files/todo-para-mujer-talla-grande.jpg",
      imageAlt: "Zapatillas urbanas blancas y rojas",
    },
    ninos: {
      imageUrl:
        "https://www.lanumero1.com.pe/cdn/shop/files/todo-para-nino_jpg.jpg",
      imageAlt: "Ropa infantil colorida",
    },
    ninas: {
      imageUrl:
        "https://www.lanumero1.com.pe/cdn/shop/files/todo-para-nina_jpg.jpg",
      imageAlt: "Ropa infantil colorida",
    },
  };
  
  export const productTabs: ProductTab[] = [
    { id: "para-el", label: "Para él", categorySlug: "hombre" },
    { id: "para-ella", label: "Para ella", categorySlug: "mujer" },
    { id: "mujer-talla-grande", label: "Mujer talla grande", categorySlug: "mujer-talla-grande" },
    { id: "ninos", label: "Niños", categorySlug: "ninos" },
    { id: "ninas", label: "Niñas", categorySlug: "ninas" },
  ];
  
  /** Textos provisionales: confirmar con marketing antes de publicar. */
  export const serviceHighlights: ServiceHighlight[] = [
    {
      id: "envios",
      title: "Envíos a todo el Perú",
      description: "Recibe tu compra donde estés.",
    },
    {
      id: "cambios",
      title: "Cambios y devoluciones",
      description: "Revisa las condiciones en cada compra.",
    },
    {
      id: "pago",
      title: "Pago seguro",
      description: "Paga en soles con tus tarjetas.",
    },
    {
      id: "atencion",
      title: "Atención por WhatsApp",
      description: "Escríbenos y te ayudamos a elegir.",
    },
  ];