import type { Category } from "@/entities/category";
import type { Product } from "@/entities/product";

const hombre: Category = {
  id: "cat-hombre",
  slug: "hombre",
  name: "Hombre",
  description:
    "Polos, camisas y prendas para hombre. Estilo casual y formal con envío a todo el Perú.",
};

const mujer: Category = {
  id: "cat-mujer",
  slug: "mujer",
  name: "Mujer",
  description:
    "Vestidos, blusas y looks para mujer. Tendencias y básicos con envío nacional.",
};

const mujertallagrande: Category = {
  id: "cat-mujer-talla-grande",
  slug: "mujer-talla-grande",
  name: "Mujer - Talla Grande",
  description:
    "Prendas especiales para mujeres de talla grande. Comodidad y estilo para cada ocasión.",
};

const nino: Category = {
  id: "cat-nino",
  slug: "ninos",
  name: "Niños",
  description:
    "Ropa y calzado para niños. Diseño divertido y comodidad para el día a día.",
};

const nina: Category = {
  id: "cat-nina",
  slug: "ninas",
  name: "Niñas",
  description:
    "Ropa y calzado para niñas. Estilo y confort para todas las edades.",
};

export const mockCategories: Category[] = [hombre, mujer, mujertallagrande, nino, nina];

export const mockProducts: Product[] = [
  {
    id: "prod-1",
    slug: "polo-algodon-clasico",
    name: "Polo de algodón clásico",
    shortDescription: "Corte regular, 100% algodón peinado, ideal para el día a día.",
    description:
      "Polo de algodón peinado con cuello rib y acabado suave. Perfecto para looks casuales. Disponible en tallas S a XL. Lavable en máquina.",
    price: 89,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
        alt: "Polo de algodón blanco clásico",
        width: 800,
        height: 800,
      },
    ],
    category: hombre,
    brand: "La Número 1",
    sku: "POL-ALG-01",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-2",
    slug: "camisa-oxford-slim",
    name: "Camisa Oxford slim",
    shortDescription: "Oxford ligero, corte slim, botones contrastados.",
    description:
      "Camisa Oxford de manga larga con corte slim y cuello button-down. Ideal para oficina o salidas. Planchado fácil.",
    price: 149,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80",
        alt: "Camisa Oxford slim azul claro",
        width: 800,
        height: 800,
      },
    ],
    category: hombre,
    brand: "La Número 1",
    sku: "CAM-OXF-02",
    updatedAt: "2026-11-05T12:00:00.000Z",
  },
  {
    id: "prod-3",
    slug: "vestido-midi-floral",
    name: "Vestido midi floral",
    shortDescription: "Silueta midi, tela fluida, estampado floral.",
    description:
      "Vestido midi con estampado floral y cintura marcada. Ligero y cómodo para primavera-verano. Cierre lateral invisible.",
    price: 199,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
        alt: "Vestido midi floral en maniquí",
        width: 800,
        height: 800,
      },
    ],
    category: mujer,
    brand: "La Número 1",
    sku: "VES-MID-03",
    updatedAt: "2026-10-20T09:00:00.000Z",
  },
  {
    id: "prod-4",
    slug: "blusa-seda-lisa",
    name: "Blusa de seda lisa",
    shortDescription: "Caída suave, manga corta, cuello redondo.",
    description:
      "Blusa lisa con caída tipo seda y manga corta. Combina con pantalón o falda. Ideal para looks elegantes diurnos.",
    price: 169,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800&q=80",
        alt: "Blusa de seda lisa blanca",
        width: 800,
        height: 800,
      },
    ],
    category: mujer,
    brand: "La Número 1",
    sku: "BLU-SED-04",
    updatedAt: "2026-11-10T15:30:00.000Z",
  },
  {
    id: "prod-5",
    slug: "zapatillas-urbanas-blancas",
    name: "Zapatillas urbanas blancas",
    shortDescription: "Suela liviana, plantilla acolchada, uso diario.",
    description:
      "Zapatillas urbanas de cuero sintético blanco con suela de goma. Cómodas para caminar todo el día. Limpiar con paño húmedo.",
    price: 229,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
        alt: "Zapatillas urbanas blancas y rojas",
        width: 800,
        height: 800,
      },
    ],
    category: mujertallagrande,
    brand: "La Número 1",
    sku: "ZAP-URB-05",
    updatedAt: "2026-11-12T11:00:00.000Z",
  },
  {
    id: "prod-6",
    slug: "botas-cuero-mujer",
    name: "Botas de cuero mujer",
    shortDescription: "Caña media, cierre lateral, suela antideslizante.",
    description:
      "Botas de cuero para mujer con caña media y cierre lateral. Ideales para otoño-invierno. Forro interior suave.",
    price: 289,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
        alt: "Botas de cuero negras para mujer",
        width: 800,
        height: 800,
      },
    ],
    category: mujertallagrande,
    brand: "La Número 1",
    sku: "BOT-CUE-06",
    updatedAt: "2026-11-08T08:00:00.000Z",
  },
  {
    id: "prod-7",
    slug: "zapatillas-urbanas-rojas",
    name: "Zapatillas urbanas rojas",
    shortDescription: "Suela liviana, plantilla acolchada, uso diario.",
    description:
      "Zapatillas urbanas de cuero sintético blanco con suela de goma. Cómodas para caminar todo el día. Limpiar con paño húmedo.",
    price: 229,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
        alt: "Zapatillas urbanas blancas y rojas",
        width: 800,
        height: 800,
      },
    ],
    category: hombre,
    brand: "La Número 1",
    sku: "ZAP-URB-07",
    updatedAt: "2026-11-12T11:00:00.000Z",
  },
  {
    id: "prod-8",
    slug: "camisa-hilo-negro-challis-manga-corta",
    name: "Camisa Hilo Negro Challis Manga Corta Hombre",
    shortDescription: "Manga corta, cuello redondo, tejido de hilo negro.",
    description:
      "Camisa de hilo negro con manga corta y cuello redondo. Perfecta para looks casuales. Disponible en tallas S a XL. Lavable en máquina.",
    price: 129,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/39411986888_1_66fdc63a-75e8-495a-ace2-bd2023f7bdb7.png?v=1739489264&width=600",
        alt: "Camisa Hilo Negro Challis Manga Corta Hombre",
        width: 800,
        height: 800,
      },
    ],
    category: hombre,
    brand: "La Número 1",
    sku: "CAM-HIL-08",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-9",
    slug: "bermuda-element-denim-strech-hombre",
    name: "Bermuda Element Denim Strech Hombre",
    shortDescription: "Corte recto, tejido de denim stretch, ideal para el día a día.",
    description:
      "Bermuda de denim stretch con corte recto. Perfecta para looks casuales. Disponible en tallas S a XL. Lavable en máquina.",
    price: 149,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214163640_1_781e6527-251f-4cf2-bce9-711f689cb4cc.png?v=1739382906&width=600",
        alt: "Bermuda Element Denim Strech Hombre",
        width: 800,
        height: 800,
      },
    ],
    category: hombre,
    brand: "La Número 1",
    sku: "BER-ELE-09",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-10",
    slug: "bermuda-element-denim-strech-hombre",
    name: "Bermuda Element Denim Strech Hombre",
    shortDescription: "Corte recto, tejido de denim stretch, ideal para el día a día.",
    description:
      "Bermuda de denim stretch con corte recto. Perfecta para looks casuales. Disponible en tallas S a XL. Lavable en máquina.",
    price: 149,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214163615_1_3a29322a-f113-471d-a2f0-aa35050b49b0.png?v=1739382861&width=600",
        alt: "Bermuda Element Denim Strech Hombre",
        width: 800,
        height: 800,
      },
    ],
    category: hombre,
    brand: "La Número 1",
    sku: "BER-ELE-10",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-11",
    slug: "short-pinky-denim-nina",
    name: "Short Pinky Denim Niña",
    shortDescription: "Short de denim para niña, ideal para looks casuales.",
    description:
      "Short Pinky de denim para niña. Una prenda cómoda y versátil para complementar looks casuales. Ideal para el día a día.",
    price: 19.90,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214179484_1_ebc7f672-d76a-4765-bca2-d9c0193ee918.jpg?v=1715126213&width=600",
        alt: "Short Pinky Denim Niña",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214179484_2_68dbf1da-560f-4723-9eb5-18b91ec00c41.jpg?v=1715126213&width=600",
        alt: "Short Pinky Denim Niña - Vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: nina,
    brand: "La Número 1",
    sku: "OKY-DOKY-667",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-12",
    slug: "polo-amir-jersey-manga-corta-nino",
    name: "Polo Amir Jersey Manga Corta Niño",
    shortDescription: "Polo de jersey para niño con manga corta.",
    description:
      "Polo Amir de tejido jersey con manga corta para niño. Una prenda cómoda y práctica para acompañar sus actividades diarias.",
    price: 9.90,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214178708_1_5483ba8b-9b7c-4507-b8dd-6e8db2e5a196.jpg?v=1713490182&width=600",
        alt: "Polo Amir Jersey Manga Corta Niño",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214178708_2_83dcd762-50e7-4c02-95d9-d73efb1f2118.jpg?v=1713490182&width=600",
        alt: "Polo Amir Jersey Manga Corta Niño - Vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: nino,
    brand: "La Número 1",
    sku: "GUGGI-846",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-13",
    slug: "camisa-hilo-negro-algodon-manga-corta-hombre",
    name: "Camisa Hilo Negro Algodón Manga Corta Hombre",
    shortDescription: "Camisa de algodón con manga corta para hombre.",
    description:
      "Camisa Hilo Negro de algodón con manga corta para hombre. Una alternativa cómoda y versátil para complementar looks casuales.",
    price: 15.00,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214177690_1_14b44210-8ddc-4046-b589-29be1af329c8.jpg?v=1713392131&width=600",
        alt: "Camisa Hilo Negro Algodón Manga Corta Hombre",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214177690_2_88f203ae-e071-40bc-8c4f-db353a8bd0f7.jpg?v=1713392131&width=600",
        alt: "Camisa Hilo Negro Algodón Manga Corta Hombre - Vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: hombre,
    brand: "La Número 1",
    sku: "OCAMPO-21",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-14",
    slug: "camisa-hilo-negro-algodon-manga-corta-hombre-2",
    name: "Camisa Hilo Negro Algodón Manga Corta Hombre",
    shortDescription: "Camisa de algodón con manga corta para hombre.",
    description:
      "Camisa Hilo Negro de algodón con manga corta para hombre. Una prenda versátil para el uso diario y ocasiones casuales.",
    price: 15.00,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214177662_1_975a8356-42f5-46b7-96e1-d93d05f7c78d.jpg?v=1716479639&width=600",
        alt: "Camisa Hilo Negro Algodón Manga Corta Hombre",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/157214177658_1_533067bb-ae2d-4fa0-9613-aba59a8f0686.jpg?v=1716479639&width=600",
        alt: "Camisa Hilo Negro Algodón Manga Corta Hombre - Vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: hombre,
    brand: "La Número 1",
    sku: "OCAMPO-20",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-15",
    slug: "polo-duck-head-jersey-manga-corta-hombre",
    name: "Polo Duck Head Jersey Manga Corta Hombre",
    shortDescription: "Polo Duck Head de tejido jersey con manga corta.",
    description:
      "Polo Duck Head de tejido jersey con manga corta para hombre. Una prenda cómoda y versátil para complementar looks casuales.",
    price: 15.00,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/39411974338_1_55f274e2-5d90-4d1c-814f-5a953e9810fc.jpg?v=1713391969&width=600",
        alt: "Polo Duck Head Jersey Manga Corta Hombre",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/39411974338_2_5748df3e-200b-478e-a3c1-cbc7fe105432.jpg?v=1713391969&width=600",
        alt: "Polo Duck Head Jersey Manga Corta Hombre - Vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: hombre,
    brand: "La Número 1",
    sku: "DH-73",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-16",
    slug: "jumper-essie-stone-nina",
    name: "Jumper Essie Stone Niña",
    shortDescription: "Jumper Essie Stone para niña.",
    description:
      "Jumper Essie Stone para niña. Una prenda versátil y cómoda para crear diferentes combinaciones de vestir.",
    price: 9.90,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/157214162639_1.jpg?v=1676675146&width=600",
        alt: "Jumper Essie Stone Niña",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/157214162639_2.jpg?v=1676675146&width=600",
        alt: "Jumper Essie Stone Niña - Vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: nina,
    brand: "La Número 1",
    sku: "JCE-42",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-17",
    slug: "blusa-essie-challis-manga-cero-nina",
    name: "Blusa Essie Challis Manga Cero Niña",
    shortDescription: "Blusa Essie Challis sin mangas para niña.",
    description:
      "Blusa Essie de tejido Challis y diseño sin mangas para niña. Una opción fresca y cómoda para los días de calor.",
    price: 9.90,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411955350_1.jpg?v=1676664066&width=600",
        alt: "Blusa Essie Challis Manga Cero Niña",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411955350_2.jpg?v=1676664066&width=600",
        alt: "Blusa Essie Challis Manga Cero Niña - Vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: nina,
    brand: "La Número 1",
    sku: "ESSIE-294",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-18",
    slug: "blusa-essie-challis-manga-cero-nina-2",
    name: "Blusa Essie Challis Manga Cero Niña",
    shortDescription: "Blusa Essie Challis sin mangas para niña.",
    description:
      "Blusa Essie de tejido Challis y diseño sin mangas para niña. Una prenda ligera y cómoda para el uso diario.",
    price: 9.90,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411955106_1.jpg?v=1676664052&width=600",
        alt: "Blusa Essie Challis Manga Cero Niña",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411955106_2.jpg?v=1676664053&width=600",
        alt: "Blusa Essie Challis Manga Cero Niña - Vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: nina,
    brand: "La Número 1",
    sku: "ESSIE-293",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-19",
    slug: "polo-best-boy-jersey-basico-manga-corta-nino",
    name: "Polo Best Boy Jersey Básico Manga Corta Niño",
    shortDescription: "Polo básico de jersey con manga corta para niño.",
    description:
      "Polo Best Boy básico de tejido jersey con manga corta para niño. Una prenda práctica y cómoda para acompañar sus actividades diarias.",
    price: 9.90,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411955718_1_de2954ab-8b1b-475e-975a-152e644285fe.jpg?v=1699041287&width=600",
        alt: "Polo Best Boy Jersey Básico Manga Corta Niño",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411955724_1_bd24061d-043d-4626-916c-1ac4babd2342.jpg?v=1699041287&width=600",
        alt: "Polo Best Boy Jersey Básico Manga Corta Niño - Vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: nino,
    brand: "La Número 1",
    sku: "BEST-BOY-107",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-20",
    slug: "blusa-magnolia-lino-shantu-manga-3-4-mujer",
    name: "¡NUEVO! - Blusa Magnolia Lino Shantú Manga 3/4 Mujer",
    shortDescription: "Blusa Magnolia de lino Shantú con manga 3/4 para mujer.",
    description:
      "Blusa Magnolia confeccionada en lino Shantú con manga 3/4 para mujer. Una prenda elegante y cómoda, ideal para ocasiones casuales y formales.",
    price: 29.90,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/files/39411976777-1_170dc892-2f24-4b26-9c6d-4e6230ed173e.png?v=1731690445&width=600",
        alt: "Blusa Magnolia Lino Shantú Manga 3/4 Mujer",
        width: 800,
        height: 800,
      },
    ],
    category: mujertallagrande,
    brand: "La Número 1",
    sku: "MAGNOLIA-108",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-20",
    slug: "polo-ethiopia-manga-corta-mujer",
    name: "Polo Ethiopia Manga Corta Mujer",
    shortDescription: "Polo de manga corta para mujer.",
    description:
      "Polo Ethiopia de manga corta para mujer. Una prenda casual y versátil para complementar diferentes looks.",
    price: 9.9,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/157214140368_1.jpg?v=1675702926&width=600",
        alt: "Polo Ethiopia Manga Corta Mujer",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/157214140368_2.jpg?v=1675702926&width=600",
        alt: "Polo Ethiopia Manga Corta Mujer - vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: mujer,
    brand: "La Número 1",
    sku: "HWK-536",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-21",
    slug: "polo-ethiopia-manga-corta-mujer-2",
    name: "Polo Ethiopia Manga Corta Mujer",
    shortDescription: "Polo Ethiopia de manga corta para mujer.",
    description:
      "Polo Ethiopia de manga corta para mujer. Ideal para un estilo casual y cómodo.",
    price: 15,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/157214140338_2.jpg?v=1658640071&width=600",
        alt: "Polo Ethiopia Manga Corta Mujer",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/157214140338_1.jpg?v=1658640071&width=600",
        alt: "Polo Ethiopia Manga Corta Mujer - vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: mujer,
    brand: "La Número 1",
    sku: "HWK-534",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-22",
    slug: "blusa-ethiopia-floreada-manga-larga-mujer",
    name: "Blusa Ethiopia Floreada Manga Larga Mujer",
    shortDescription: "Blusa floreada de manga larga para mujer.",
    description:
      "Blusa Ethiopia floreada de manga larga para mujer. Una opción casual para complementar diferentes estilos.",
    price: 19.9,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411919533.jpg?v=1632866454&width=600",
        alt: "Blusa Ethiopia Floreada Manga Larga Mujer",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411919533_2.jpg?v=1632866454&width=600",
        alt: "Blusa Ethiopia Floreada Manga Larga Mujer - vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: mujer,
    brand: "La Número 1",
    sku: "EZRA-1748",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-23",
    slug: "blusa-ethiopia-chalis-manga-cero-mujer",
    name: "Blusa Ethiopia Chalis Manga Cero Mujer",
    shortDescription: "Blusa Chalis de manga cero para mujer.",
    description:
      "Blusa Ethiopia Chalis de manga cero para mujer. Una prenda ligera de estilo casual.",
    price: 15,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411955152_1.jpg?v=1699042940&width=600",
        alt: "Blusa Ethiopia Chalis Manga Cero Mujer",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411955152_2.jpg?v=1699042940&width=600",
        alt: "Blusa Ethiopia Chalis Manga Cero Mujer - vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: mujer,
    brand: "La Número 1",
    sku: "EZRA-2540",
    updatedAt: "2026-11-01T10:00:00.000Z",
  },
  {
    id: "prod-24",
    slug: "jogger-best-boy-franela-nino",
    name: "Jogger Best Boy Franela Niño",
    shortDescription: "Jogger de franela para niño, ideal para looks casuales.",
    description: "Jogger Best Boy de franela para niño, ideal para looks casuales.",
    price: 19.90,
    currency: "PEN",
    availability: "InStock",
    images: [
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411922040_1.jpg?v=1646674170&width=600",
        alt: "Jogger Best Boy Franela Niño",
        width: 800,
        height: 800,
      },
      {
        url: "https://www.lanumero1.com.pe/cdn/shop/products/39411922040_2.jpg?v=1646674170&width=600",
        alt: "Jogger Best Boy Franela Niño - vista secundaria",
        width: 800,
        height: 800,
      },
    ],
    category: nino,
    brand: "La Número 1",
    sku: "EZRA-2541",
    updatedAt: "2026-11-01T10:00:00.000Z",
  }
];