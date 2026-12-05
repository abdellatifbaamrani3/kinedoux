import type { Metadata } from "next";

import { BundleBanner } from "@/components/home/BundleBanner";
import { BrandClosing, OrderSteps } from "@/components/home/BrandHome";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { ProductGrid } from "@/components/home/ProductGrid";
import { TrustBar } from "@/components/home/TrustBar";
import { TrustLedger } from "@/components/home/TrustLedger";
import { PageHero } from "@/components/ui/PageHero";
import { localeFromParams } from "@/i18n/get-locale";
import { faqCopy } from "@/i18n/home-copy";
import { localePath } from "@/i18n/locale";
import { pagesCopy } from "@/i18n/pages-copy";
import { localizeProducts } from "@/i18n/products-copy";
import { uiCopy } from "@/i18n/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const ui = uiCopy(await localeFromParams(params));
  return {
    title: ui.nav[1].label,
    description: ui.collectionsBody,
  };
}

export default async function CollectionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await localeFromParams(params);
  const ui = uiCopy(locale);
  const P = pagesCopy(locale).collections;
  return (
    <>
      <PageHero
        kicker={P.kicker}
        title={P.title}
        sub={P.sub}
        image="/images/hero-kenidoux-collection-2.webp"
        imageAlt={ui.collectionsTitle}
        focus="50% 55%"
        ctas={[
          { label: P.cta, href: "#products" },
          { label: P.needCta, href: `${localePath("/", locale)}#quiz`, tone: "outline" },
        ]}
      />
      <TrustBar />
      <div className="bg-alabaster pt-10">
        <ProductGrid products={localizeProducts(locale)} showIntro={false} />
      </div>
      <div className="kd-defer">
        <BundleBanner />
      </div>
      <div className="kd-defer">
        <OrderSteps locale={locale} />
      </div>
      <div className="kd-defer">
        <TrustLedger />
      </div>
      <div className="kd-defer">
        <FaqAccordion items={faqCopy(locale)} title={ui.faqTitle} subtitle={ui.faqSub} />
      </div>
      <div className="kd-defer">
        <BrandClosing locale={locale} href={`${localePath("/", locale)}#needs`} />
      </div>
    </>
  );
}
