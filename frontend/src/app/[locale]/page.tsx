import { Check } from "lucide-react";

import { localeFromParams } from "@/i18n/get-locale";
import { faqCopy, homeCopy } from "@/i18n/home-copy";
import { brandHomeCopy } from "@/i18n/brand-home-copy";
import { localizeProducts } from "@/i18n/products-copy";
import { singleOffer } from "@/data/products";
import { uiCopy } from "@/i18n/ui";
import {
  BrandClosing,
  BrandFacts,
  OrderSteps,
  ShopByNeed,
} from "@/components/home/BrandHome";
import { HeroSlider, type HeroSlide } from "@/components/home/HeroSlider";
import { localePath } from "@/i18n/locale";
import { money } from "@/i18n/money";
import { TrustBar } from "@/components/home/TrustBar";
import { ProductGrid } from "@/components/home/ProductGrid";
import { QuickDiagnosis } from "@/components/home/QuickDiagnosis";
import { TrustLedger } from "@/components/home/TrustLedger";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OrderKitButton } from "@/components/home/BundleBanner";
import { StickyMobileCta } from "@/components/layout/StickyMobileCta";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await localeFromParams(params);
  const HOME = homeCopy(locale);
  const BRAND = brandHomeCopy(locale);
  const ui = uiCopy(locale);
  const products = localizeProducts(locale);
  const picks = Object.fromEntries(
    products.map((product) => [
      product.slug,
      {
        slug: product.slug,
        nameAr: product.nameAr,
        cardSubheading: product.cardSubheading,
        price: singleOffer(product).price,
      },
    ]),
  );

  const price = (slug: string) => money(picks[slug]?.price ?? 0, locale);
  const fill = (t: string) =>
    t
      .replace("{palma}", price("kenidoux-palma"))
      .replace("{talona}", price("kenidoux-talona"))
      .replace("{dorma}", price("kenidoux-dorma"))
      .replace("{lumba}", price("kenidoux-lumba"));
  const S = BRAND.slider;
  const slides: HeroSlide[] = [
    {
      id: "gift",
      image: "/images/banners/gift-v6.webp",
      focus: "75% 35%",
      ...S.gift,
      ctas: [
        {
          label: fill(S.gift.ctas[0]),
          href: localePath("/products/kenidoux-palma#offer", locale),
        },
        { label: S.gift.ctas[1], href: "#products" },
      ],
    },
    {
      id: "fresh",
      image: "/images/banners/new-v6.webp",
      focus: "68% 55%",
      ...S.fresh,
      ctas: [
        {
          label: fill(S.fresh.ctas[0]),
          href: localePath("/products/kenidoux-talona#offer", locale),
        },
        {
          label: fill(S.fresh.ctas[1]),
          href: localePath("/products/kenidoux-dorma#offer", locale),
        },
      ],
    },
    {
      id: "drive",
      image: "/images/banners/drive-v5.webp",
      focus: "72% 78%",
      ...S.drive,
      ctas: [
        {
          label: fill(S.drive.ctas[0]),
          href: localePath("/products/kenidoux-lumba#offer", locale),
        },
        {
          label: S.drive.ctas[1],
          href: localePath("/products/kenidoux-lumba#how", locale),
        },
      ],
    },
  ];

  return (
    <>
      <HeroSlider slides={slides} rtl={locale === "ar"} labels={S.labels} />
      <BrandFacts locale={locale} />
      <div className="kd-defer">
        <TrustBar />
      </div>
      <div className="kd-defer">
        <ShopByNeed locale={locale} picks={picks} />
      </div>

      <div className="kd-defer">
        <QuickDiagnosis
          quiz={HOME.quiz}
          fromLabel={locale === "fr" ? "dès" : locale === "en" ? "from" : "من"}
          picks={picks}
        />
      </div>

      <section className="kd-defer bg-alabaster">
        <ProductGrid
          products={products}
          kicker={HOME.products.eyebrow}
          title={HOME.products.title}
          subtitle={ui.productsSubtitle}
          rail
        />
        <div className="kd-container pb-16">
          <div className="rounded-2xl bg-sage p-6 text-center ring-1 ring-brand/15 md:p-8">
            <h3 className="text-xl font-bold text-brand-dark">
              {HOME.bundle.title}
            </h3>
            <p className="mt-2 text-muted">{HOME.bundle.subtitle}</p>
            <OrderKitButton
              className="kd-cta mx-auto mt-5 sm:w-auto"
              label={HOME.bundle.cta}
            />
          </div>
        </div>
      </section>

      <div className="kd-defer">
        <OrderSteps locale={locale} />
      </div>
      <div className="kd-defer">
        <TrustLedger />
      </div>

      <section className="kd-defer kd-section bg-alabaster">
        <div className="kd-container">
          <SectionHeading
            eyebrow={HOME.expectations.eyebrow}
            title={HOME.expectations.title}
          />
          <div className="mx-auto mt-10 grid max-w-3xl gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-sage p-6 ring-1 ring-brand/10">
              <h3 className="text-lg font-bold text-brand-dark">
                {HOME.expectations.yesTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {HOME.expectations.yes.map((x) => (
                  <li key={x} className="flex gap-2 text-sm text-muted">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                      aria-hidden
                    />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-6 ring-1 ring-brand/10">
              <h3 className="text-lg font-bold text-brand-dark">
                {HOME.expectations.noTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {HOME.expectations.no.map((x) => (
                  <li key={x} className="flex gap-2 text-sm text-muted">
                    <span aria-hidden>—</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="kd-defer">
        <FaqAccordion
          items={faqCopy(locale)}
          title={ui.faqTitle}
          subtitle={ui.faqSub}
        />
      </div>
      <div className="kd-defer">
        <BrandClosing locale={locale} />
      </div>

      <StickyMobileCta
        href="#needs"
        label={BRAND.closing.cta}
        note={BRAND.closing.reassurance}
      />
    </>
  );
}
