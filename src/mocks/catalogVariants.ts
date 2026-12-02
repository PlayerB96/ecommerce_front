import type { Product, ProductVariant } from "@/entities/product";
import { mockProducts } from "@/mocks/catalog";

type Extras = {
  compareAtPrice?: number;
  variants?: ProductVariant[];
};

function sizes(prefix: string, stockBySize: Record<string, number>): ProductVariant[] {
  return Object.entries(stockBySize).map(([size, stock]) => ({
    id: `${prefix}-${size}`,
    size,
    stock,
  }));
}

/** Cada producto cubre un caso distinto de la tarjeta. */
const extrasBySlug: Record<string, Extras> = {
  // Con descuento, algunas tallas agotadas y una con pocas unidades.
  "polo-algodon-clasico": {
    compareAtPrice: 129,
    variants: sizes("pol", { S: 8, M: 12, L: 3, XL: 0 }),
  },
  // Sin descuento, talla S agotada.
  "camisa-oxford-slim": {
    variants: sizes("cam", { S: 0, M: 6, L: 9, XL: 2 }),
  },
  // Con descuento y pocas unidades en varias tallas.
  "vestido-midi-floral": {
    compareAtPrice: 249,
    variants: sizes("ves", { XS: 4, S: 5, M: 2, L: 0 }),
  },
  // Una sola variante: no hay selector, el botón agrega directo.
  "blusa-seda-lisa": {
    variants: [{ id: "blu-unica", size: "Única", stock: 10 }],
  },
  // Numeración de calzado.
  "zapatillas-urbanas-blancas": {
    variants: sizes("zap", { "38": 2, "39": 5, "40": 7, "41": 4, "42": 0 }),
  },
  // Todo el stock en 0: la tarjeta debe mostrarse como agotada.
  "botas-cuero-mujer": {
    variants: sizes("bot", { "36": 0, "37": 0, "38": 0 }),
  },
};

export const catalogProducts: Product[] = mockProducts.map((product) => ({
  ...product,
  ...(extrasBySlug[product.slug] ?? {}),
}));