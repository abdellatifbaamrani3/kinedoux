import type { Metadata } from "next";

import { localeFromParams } from "@/i18n/get-locale";
import { localePath } from "@/i18n/locale";
import { aboutCopy } from "@/i18n/home-copy";
import { pagesCopy } from "@/i18n/pages-copy";
import { localizeProducts } from "@/i18n/products-copy";
import { uiCopy } from "@/i18n/ui";
import { BrandClosing, BrandFacts, OrderSteps } from "@/components/home/BrandHome";
import { ProductGrid } from "@/components/home/ProductGrid";
import { AlternatingSection } from "@/components/ui/AlternatingSection";
import { PageHero } from "@/components/ui/PageHero";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const about = aboutCopy(await localeFromParams(params));
  return { title: about.heroTitle, description: about.heroSubtitle };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await localeFromParams(params);
  const ABOUT = aboutCopy(locale);
  const P = pagesCopy(locale).about;
  const ui = uiCopy(locale);
  return (
    <>
      <PageHero
        kicker={P.kicker}
        title={ABOUT.heroTitle}
        sub={ABOUT.heroSubtitle}
        image="/images/about-hub-2.webp"
        imageAlt={ABOUT.heroTitle}
        focus="55% 45%"
        ctas={[
          { label: P.cta, href: localePath("/collections", locale) },
          { label: P.contact, href: localePath("/contact", locale), tone: "outline" },
        ]}
      />
      <BrandFacts locale={locale} headingAs="h2" />
      {ABOUT.sections.map((s, i) => (
        <div key={s.title} className={i > 0 ? "kd-defer" : undefined}>
          <AlternatingSection
            index={i + 1}
            title={s.title}
            body={s.body}
            bullets={[...s.bullets]}
            image={i === 0 ? "/images/about-unbox-2.webp" : s.image}
            imageAlt={s.title}
          />
        </div>
      ))}
      <div className="kd-defer bg-alabaster">
        <ProductGrid products={localizeProducts(locale)} kicker={P.productsKicker} title={ui.lineTitle} rail />
      </div>
      <div className="kd-defer">
        <OrderSteps locale={locale} />
      </div>
      <div className="kd-defer">
        <BrandClosing locale={locale} href={localePath("/collections", locale)} />
      </div>
    </>
  );
}
