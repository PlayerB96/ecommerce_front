export type CampaignCard = {
  id: string;
  title: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
  badge: string;
};

/** Campañas home — moda / prendas (mock alineado a futuro módulo campaigns). */
export const mockCampaigns: CampaignCard[] = [
  {
    id: "camp-1",
    title: "Hombre",
    href: "/categoria/hombre",
    imageUrl:
      "https://www.lanumero1.com.pe/cdn/shop/files/SESION_10.0605457.jpg",
    imageAlt: "Look hombre con camisa y pantalón",
    badge: "OFERTA | -40% DSCTO.",
  },
  {
    id: "camp-2",
    title: "Mujer talla grande",
    href: "/categoria/mujer-talla-grande",
    imageUrl:
      "https://www.lanumero1.com.pe/cdn/shop/files/SESION_10.0605891.jpg",
    imageAlt: "Look mujer con vestido talla grande",
    badge: "OFERTA | -40% DSCTO.",
  },
  {
    id: "camp-3",
    title: "Mujer",
    href: "/categoria/mujer",
    imageUrl:
      "https://www.lanumero1.com.pe/cdn/shop/files/SESION_10.0605633.jpg",
    imageAlt: "Look mujer con vestido",
    badge: "OFERTA | -30% DSCTO.",
  },
  {
    id: "camp-4",
    title: "Niños",
    href: "/categoria/ninos",
    imageUrl:
      "https://www.lanumero1.com.pe/cdn/shop/products/Sesion-sin-titulo18097.jpg",
    imageAlt: "Look niño con polo y short",
    badge: "OFERTA | -40% DSCTO.",
  },
  {
    id: "camp-5",
    title: "Niñas",
    href: "/categoria/ninas",
    imageUrl:
      "https://www.lanumero1.com.pe/cdn/shop/files/SESION_10.0605768.jpg",
    imageAlt: "Look niña con vestido",
    badge: "OFERTA | -40% DSCTO.",
  },
];
