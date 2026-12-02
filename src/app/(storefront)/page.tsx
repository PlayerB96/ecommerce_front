import { listAllProducts, listCategories } from "@/features/catalog/api";
import { CampaignStrip } from "@/features/campaigns/components/CampaignStrip";
import { CategoryTiles } from "@/features/home/components/CategoryTiles";
import { HeroCarousel } from "@/features/home/components/HeroCarousel";
import { NewsletterSignup } from "@/features/home/components/NewsletterSignup";
import { ProductTabsRail } from "@/features/home/components/ProductTabsRail";
import { ServiceHighlights } from "@/features/home/components/ServiceHighlights";
import { buildHomeMetadata } from "@/features/seo/buildMetadata";
import {
  JsonLdScript,
  organizationJsonLd,
  websiteJsonLd,
} from "@/features/seo/jsonLd";
import { mockCampaigns } from "@/mocks/campaigns";
import {
  categoryImages,
  heroSlides,
  productTabs,
  serviceHighlights,
} from "@/mocks/home";
import { env } from "@/shared/config/env";

export const revalidate = 3600;

export const metadata = buildHomeMetadata();

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    listCategories(),
    listAllProducts(),
  ]);

  return (
    <>
      <JsonLdScript data={organizationJsonLd()} />
      <JsonLdScript data={websiteJsonLd()} />

      <h1 className="sr-only">{env.siteName}: moda y calzado online en Perú</h1>

      <HeroCarousel slides={heroSlides} />
      <CategoryTiles categories={categories} images={categoryImages} />
      <ProductTabsRail
        title="Lo más buscado"
        tabs={productTabs}
        products={products}
      />
      <CampaignStrip campaigns={mockCampaigns} />
      <ServiceHighlights items={serviceHighlights} />
      <NewsletterSignup />
    </>
  );
}