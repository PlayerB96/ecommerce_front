import { listAllProducts } from "@/features/catalog/api";
import { CampaignStrip } from "@/features/campaigns/components/CampaignStrip";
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
  heroSlides,
  productTabs,
  serviceHighlights,
} from "@/mocks/home";
import { env } from "@/shared/config/env";

export const revalidate = 3600;

export const metadata = buildHomeMetadata();

export default async function HomePage() {
  const products = await listAllProducts();

  return (
    <>
      <JsonLdScript data={organizationJsonLd()} />
      <JsonLdScript data={websiteJsonLd()} />

      <h1 className="sr-only">{env.siteName}: moda y calzado online en Perú</h1>

      <HeroCarousel slides={heroSlides} />
      <CampaignStrip campaigns={mockCampaigns} />
      <ProductTabsRail
        title="Lo más buscado"
        tabs={productTabs}
        products={products}
      />
      <ServiceHighlights items={serviceHighlights} />
      <NewsletterSignup />
    </>
  );
}
