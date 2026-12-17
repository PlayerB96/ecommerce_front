import {
  getProductBySlug,
  listAllProducts,
  listFeaturedProducts,
} from "@/features/catalog/api";
import { Breadcrumbs } from "@/features/catalog/components/Breadcrumbs";
import { ProductCard } from "@/features/catalog/components/ProductCard";
import { buildProductMetadata } from "@/features/seo/buildMetadata";
import { ProductGallery } from "@/features/catalog/components/ProductGallery";
import { ProductPurchase } from "@/features/catalog/components/ProductPurchase";
import {
  breadcrumbJsonLd,
  JsonLdScript,
  productJsonLd,
} from "@/features/seo/jsonLd";
import { siteContainerClass } from "@/shared/ui/siteContainer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const revalidate = 3600;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const products = await listAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Producto no encontrado" };
  }
  return buildProductMetadata(product);
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = (await listFeaturedProducts(4)).filter(
    (p) => p.id !== product.id,
  );
  const image = product.images[0];

  const crumbs = [
    { name: "Inicio", path: "/" },
    {
      name: product.category.name,
      path: `/categoria/${product.category.slug}`,
    },
    { name: product.name, path: `/producto/${product.slug}` },
  ];

  return (
    <>
      <JsonLdScript data={productJsonLd(product)} />
      <JsonLdScript
        data={breadcrumbJsonLd(
          crumbs.map((c) => ({ name: c.name, path: c.path })),
        )}
      />
      <div className={`${siteContainerClass} bg-white py-6 sm:py-10`}>
        {/* Breadcrumbs */}
        <Breadcrumbs items={crumbs} />
        {/* Product detail */}
        <section className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            {/* Thumbnails: preparado para una futura galería */}
            {/* Product gallery */}
            <ProductGallery
              images={product.images}
            />
          
          {/* Purchase information */}
          <div className="lg:sticky lg:top-24 lg:self-start">

            {/* Category */}
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Link
                href={`/categoria/${product.category.slug}`}
                className="transition hover:text-brand-orange"
              >
                {product.category.name}
              </Link>
              <span>/</span>
              <span>Detalle del producto</span>
            </div>

            {/* Name */}
            <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-brand-black sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>

            {/* SKU */}
            {product.sku ? (
              <p className="mt-3 text-xs tracking-wide text-gray-400">
                SKU: {product.sku}
              </p>
            ) : null}

            {/* Short description */}
            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
              {product.shortDescription}
            </p>

            {/* Purchase component */}
            <div className="mt-6 border-t border-gray-200 pt-6">
              <ProductPurchase product={product} />
            </div>

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-3 divide-x divide-gray-200 rounded-2xl border border-gray-100 bg-gray-50 py-5">
              <div className="px-2 text-center">
                <p className="text-xl">🚚</p>
                <p className="mt-2 text-xs font-semibold text-brand-black">
                  Envíos
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  A nivel nacional
                </p>
              </div>

              <div className="px-2 text-center">
                <p className="text-xl">🔒</p>
                <p className="mt-2 text-xs font-semibold text-brand-black">
                  Pago seguro
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Compra protegida
                </p>
              </div>

              <div className="px-2 text-center">
                <p className="text-xl">🎧</p>
                <p className="mt-2 text-xs font-semibold text-brand-black">
                  Soporte
                </p>
                <p className="mt-1 text-[10px] text-gray-500">
                  Atención al cliente
                </p>
              </div>
            </div>

            {/* Link to category */}
            <Link
              href={`/categoria/${product.category.slug}`}
              className="mt-6 inline-block text-sm font-medium text-brand-black underline underline-offset-4 transition hover:text-brand-orange"
            >
              Ver más en {product.category.name}
            </Link>

          </div>
        </section>

        {/* Description */}
        <section className="mt-16 border-t border-gray-200 pt-10">
          <h2 className="text-xl font-bold text-brand-black">
            Descripción del producto
          </h2>
          <p className="mt-5 max-w-4xl whitespace-pre-line text-sm leading-8 text-gray-600">
            {product.description}
          </p>
        </section>

        {/* Related products */}
        {related.length > 0 ? (
          <section className="mt-16 border-t border-gray-200 pt-12">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange">
                  Descubre más
                </p>
                <h2 className="mt-2 text-2xl font-bold text-brand-black">
                  También te puede interesar
                </h2>
              </div>

              <Link
                href={`/categoria/${product.category.slug}`}
                className="text-sm font-medium text-brand-black underline underline-offset-4 transition hover:text-brand-orange"
              >
                Ver categoría
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
