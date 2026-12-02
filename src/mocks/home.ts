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
      id: "hero-envio",
      title: "Compra online con envío a todo el Perú",
      subtitle: "Prendas, calzado y accesorios. Precios en soles y compra segura.",
      ctaLabel: "Ver novedades",
      href: "/categoria/mujer",
      imageUrl:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600&q=80",
      imageAlt: "Selección de moda de la nueva temporada",
    },
    {
      id: "hero-hombre",
      title: "Básicos para todos los días",
      subtitle: "Polos y camisas cómodos, fáciles de combinar.",
      ctaLabel: "Ver Hombre",
      href: "/categoria/hombre",
      imageUrl:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1600&q=80",
      imageAlt: "Polo de algodón blanco clásico",
    },
    {
      id: "hero-mujer",
      title: "Looks livianos para la temporada",
      subtitle: "Vestidos y blusas de caída suave.",
      ctaLabel: "Ver Mujer",
      href: "/categoria/mujer",
      imageUrl:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1600&q=80",
      imageAlt: "Vestido midi floral",
    },
  ];
  
  /** Clave = slug de la categoría. */
  export const categoryImages: Record<string, CategoryImage> = {
    hombre: {
      imageUrl:
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=80",
      imageAlt: "Camisa Oxford slim azul claro",
    },
    mujer: {
      imageUrl:
        "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=900&q=80",
      imageAlt: "Blusa de seda lisa blanca",
    },
    calzado: {
      imageUrl:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80",
      imageAlt: "Zapatillas urbanas blancas y rojas",
    },
  };
  
  export const productTabs: ProductTab[] = [
    { id: "para-el", label: "Para él", categorySlug: "hombre" },
    { id: "para-ella", label: "Para ella", categorySlug: "mujer" },
    { id: "calzado", label: "Calzado", categorySlug: "calzado" },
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