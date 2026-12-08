import Link from "next/link";
import { Armchair, Check, Monitor, Moon, ShieldCheck, Users } from "lucide-react";

import { getLocale } from "@/i18n/get-locale";
import { faqCopy, homeCopy } from "@/i18n/home-copy";
import { localePath } from "@/i18n/locale";
import { localizeProduct, localizeProducts } from "@/i18n/products-copy";
import { uiCopy } from "@/i18n/ui";
import { pagesCopy } from "@/i18n/pages-copy";
import { fullKitOffer, type Product, type WhoIcon } from "@/data/products";
import { CONFIRMATION_PHONE } from "@/data/order-upgrade";
import { IMAGES } from "@/data/images";
import { sectionImageSize } from "@/data/section-image-size";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { ProductOfferShell } from "./ProductOfferShell";
import { ProductCrossSell } from "./ProductCrossSell";
import { ProductProof } from "./ProductProof";
import { SectionImage } from "./SectionImage";
import { MidOrderCta } from "./MidOrderCta";
import { WhatsAppAskLink } from "./WhatsAppAskLink";

const WHO_ICONS = [Armchair, Monitor, Users] as const;

/** Cheap test products: no back-kit bundle, and only the other test product below the page. */
const TEST_PRODUCTS = ["kenidoux-talona", "kenidoux-dorma", "kenidoux-rosa", "kenidoux-genua"];
const TEST_CROSS_SELL = {
  ar: { title: "راحة أخرى من كينيدو", sub: "نفس التوصيل المجاني ونفس الخلاص عند الباب." },
  fr: { title: "Un autre confort Kinédoux", sub: "Même livraison offerte, même paiement à la porte." },
  en: { title: "More comfort from Kinédoux", sub: "Same free delivery, same payment at the door." },
} as const;
const WHO_ICON_BY_NAME: Record<WhoIcon, typeof Armchair> = { seat: Armchair, screen: Monitor, people: Users };

export async function ProductLandingView({ product: source }: { product: Product }) {
  const locale = await getLocale();
  const ui = uiCopy(locale);
  const PC = pagesCopy(locale).product;
  const HOME = homeCopy(locale);
  const product = localizeProduct(source, locale);
  const isTest = TEST_PRODUCTS.includes(product.slug);
  const related = localizeProducts(locale).filter(
    (item) => item.slug !== product.slug && (!isTest || TEST_PRODUCTS.includes(item.slug)),
  );
  const crossSellCopy = isTest ? TEST_CROSS_SELL[locale] : HOME.causes;
  const emotional = product.sections.find((section) => section.kind === "emotional");
  const science = product.sections.find((section) => section.kind === "science");
  const materials = product.sections.find((section) => section.kind === "materials");
  const kit = localizeProduct(fullKitOffer().product, locale);
  const bundleOffer = kit.offers.find((item) => item.id === fullKitOffer().offer.id) ?? fullKitOffer().offer;
  const photos = product.photos;
  const noGuide = product.hasGuide === false;
  const faqs = [...(product.faqExtra ?? []), ...faqCopy(locale)
    .filter((item) => {
      if (product.slug === "kenidoux-lumba") return true;
      return !/لومبا|Lumba/i.test(`${item.q} ${item.a}`);
    })
    .map(({ q, a, aNoGuide }: { q: string; a: string; aNoGuide?: string }) => ({ q, a: (noGuide && aNoGuide) || a }))];
  const confirmSteps = ui.confirmSteps.map(({ title, body, bodyNoGuide }: { title: string; body: string; bodyNoGuide?: string }) => ({
    title,
    body: (noGuide && bodyNoGuide) || body,
  }));

  return (
    <>
      <div className="kd-product">
        <div className="border-b border-brand/10 bg-alabaster">
          <div className="kd-container py-2.5 text-kd-small font-medium text-muted">
            <Link href={localePath("/", locale)} className="hover:text-brand">
              {ui.home}
            </Link>
            <span className="mx-2">/</span>
            <Link href={localePath("/collections", locale)} className="hover:text-brand">
              {ui.productsNav}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-kd-small font-medium text-brand-dark">{product.nameAr}</span>
          </div>
        </div>

        <ProductOfferShell
          product={product}
          bundleOffer={bundleOffer}
          finalKicker={PC.finalKicker}
          finalTitle={product.finalTitle}
          finalSub={HOME.finalCta.sub}
          finalNote={HOME.finalCta.reassurance}
          finalImage={photos.final}
        >
          <section className="kd-defer px-4 py-4 lg:px-0">
            <article className="overflow-hidden rounded-2xl border border-brand/10 bg-white">
              <SectionImage {...sectionImageSize(photos.problem)} src={photos.problem} alt={emotional?.title ?? product.nameAr} className="rounded-none" />
              <div className="p-4">
                <p className="text-kd-small font-medium text-coral">{ui.problem}</p>
                <h2 className="mt-3 text-kd-h2 font-bold text-brand-dark">{emotional?.title}</h2>
                <p className="kd-copy mt-3 text-kd-body text-brand-dark">{product.painScene}</p>
                {emotional?.body ? <p className="kd-copy mt-3 text-kd-secondary text-muted">{emotional.body}</p> : null}
                {product.heroHook.body ? <p className="kd-copy mt-3 text-kd-secondary text-muted">{product.heroHook.body}</p> : null}
              </div>
            </article>
          </section>

          <section className="px-4 py-4 lg:px-0">
            <p className="kd-kicker">{PC.whoKicker}</p>
            <h2 className="mt-1 text-kd-h2 font-bold text-brand-dark">{ui.whoTitle}</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {product.whoFor.map((line, index) => {
                const named = product.whoIcons?.[index];
                const Icon = named ? WHO_ICON_BY_NAME[named] : (WHO_ICONS[index] ?? Moon);
                return (
                  <li key={line} className="flex items-center gap-3 rounded-2xl bg-sage/70 p-4 ring-1 ring-brand/10">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
                      <Icon className="h-5 w-5 text-brand" aria-hidden />
                    </span>
                    <span className="text-kd-secondary font-bold text-brand-dark">{line}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="kd-defer px-4 py-4 lg:px-0">
            <article className="overflow-hidden rounded-2xl border border-brand/10 bg-white">
              <SectionImage {...sectionImageSize(photos.solution)} src={photos.solution} alt={product.solutionAlt ?? science?.title ?? product.nameAr} className="rounded-none" />
              <div className="p-4">
                <p className="text-kd-small font-medium text-brand">{ui.solution}</p>
                <h2 className="mt-3 text-kd-h2 font-bold text-brand-dark">{science?.title}</h2>
                {science?.body ? <p className="kd-copy mt-3 text-kd-secondary text-muted">{science.body}</p> : null}
              </div>
            </article>
          </section>

          <section id="how" className="kd-defer px-4 py-4 lg:px-0">
            <p className="kd-kicker">{PC.howKicker}</p>
            <h2 className="mt-1 text-kd-h2 font-bold text-brand-dark">{product.howTitle}</h2>
            <SectionImage
              {...sectionImageSize(photos.how)}
              src={photos.how}
              alt={product.stepsImageAlt ?? product.howTitle}
              className="mt-3"
            />
            <ol className="mt-3 grid gap-3">
              {product.steps.map((step, index) => (
                <li key={step.title} className="flex gap-3 rounded-2xl border border-brand/10 bg-white p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-kd-small font-bold text-white">{index + 1}</span>
                  <span>
                    <span className="block text-kd-h3 font-bold text-brand-dark">{step.title}</span>
                    <span className="kd-copy mt-3 block text-kd-secondary text-muted">{step.body}</span>
                  </span>
                </li>
              ))}
            </ol>
            {photos.result ? (
              <SectionImage {...sectionImageSize(photos.result)} src={photos.result} alt={product.nameAr} className="mt-3" />
            ) : null}
          </section>

          <MidOrderCta />

          {photos.heat && photos.heatTitle ? (
            <section className="kd-defer px-4 py-4 lg:px-0">
              <article className="overflow-hidden rounded-2xl border border-brand/10 bg-white">
                <SectionImage {...sectionImageSize(photos.heat)} src={photos.heat} alt={photos.heatTitle} className="rounded-none" />
                <div className="p-4">
                  <h2 className="text-kd-h2 font-bold text-brand-dark">{photos.heatTitle}</h2>
                  {photos.heatBody ? <p className="kd-copy mt-3 text-kd-secondary text-muted">{photos.heatBody}</p> : null}
                </div>
              </article>
            </section>
          ) : null}

          <section id="kit" className="kd-defer px-4 py-4 lg:px-0">
            <div className="overflow-hidden rounded-2xl border border-brand/10 bg-white p-4">
              <p className="kd-kicker">{PC.kitKicker}</p>
              <h2 className="mt-1 text-kd-h2 font-bold text-brand-dark">{materials?.title ?? ui.materialsEyebrow}</h2>
              {materials?.body ? <p className="kd-copy mt-3 text-kd-secondary text-muted">{materials.body}</p> : null}
              {materials?.cards ? (
                <ul className="mt-4 grid gap-3">
                  {materials.cards.map((card) => (
                    <li key={card.title}>
                      <p className="text-kd-h3 font-bold text-brand-dark">{card.title}</p>
                      <p className="font-sans text-kd-small font-medium text-brand">{card.latin}</p>
                      <p className="kd-copy mt-3 text-kd-secondary text-muted">{card.body}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
              <h3 className="mt-5 text-kd-h3 font-bold text-brand-dark">{product.kitTitle}</h3>
              <SectionImage
                {...sectionImageSize(photos.box)}
                src={photos.box}
                alt={product.kitImageAlt ?? product.kitTitle}
                bleed
                className="mt-3 mb-3"
              />
              <ul className="grid gap-3">
                {product.kitContents.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-kd-body text-brand-dark">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {product.comparisonOriginal.length > 0 ? (
          <section id="comparison" className="kd-defer px-4 py-4 lg:px-0">
            <p className="kd-kicker">{PC.compareKicker}</p>
            <h2 className="mt-1 text-kd-h2 font-bold text-brand-dark">{product.compareTitle}</h2>
            <ul className="mt-3 grid gap-3">
              {product.comparisonOriginal.map((row, index) => (
                <li key={row} className="rounded-2xl border border-brand/10 bg-white p-4">
                  <p className="text-kd-small font-medium text-brand">{ui.brand}</p>
                  <p className="kd-copy mt-3 text-kd-body font-bold text-brand-dark">{row}</p>
                  {product.compareMarket[index] ? (
                    <>
                      <p className="mt-3 text-kd-small font-medium text-muted">{ui.market}</p>
                      <p className="kd-copy mt-3 text-kd-secondary text-muted">{product.compareMarket[index]}</p>
                    </>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
          ) : null}

          <MidOrderCta />

          <section id="delivery" className="kd-defer px-4 py-4 lg:px-0">
            <div className="rounded-2xl bg-brand-dark p-5 md:p-6">
              <p className="kd-kicker text-leaf">{ui.confirmKicker}</p>
              <h2 className="mt-1 text-kd-h2 font-bold text-white">{ui.confirmTitle}</h2>
              <ol className="mt-4 grid gap-3">
                {confirmSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-action font-sans text-kd-small font-bold text-white">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block text-kd-h3 font-bold text-white">{step.title.replace(/^\d+\.\s*/, "")}</span>
                      <span className="kd-copy mt-2 block text-kd-secondary text-white/75">{step.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <div className="kd-defer">
            <ProductProof title={ui.proofTitle} items={product.testimonials} />
          </div>

          <section className="kd-defer px-4 py-4 lg:px-0">
            <article className="overflow-hidden rounded-2xl border border-brand/10 bg-white">
              <SectionImage
                {...sectionImageSize(IMAGES.home.unboxing)}
                src={IMAGES.home.unboxing}
                alt={ui.whoWeTitle}
                className="rounded-none"
              />
              <div className="p-4">
                <h2 className="text-kd-h2 font-bold text-brand-dark">{ui.whoWeTitle}</h2>
                <p className="kd-copy mt-3 text-kd-secondary text-muted">{ui.whoWeBody}</p>
                {CONFIRMATION_PHONE ? (
                  <p className="mt-3 text-kd-secondary font-bold text-brand-dark">{ui.whoWePhone(CONFIRMATION_PHONE)}</p>
                ) : null}
              </div>
            </article>
          </section>

          <div className="kd-defer">
            <FaqAccordion className="!py-8 lg:!py-10" items={faqs} title={ui.faqTitle} subtitle={ui.faqSub} />
          </div>
          <p className="bg-alabaster px-4 pb-8 text-center lg:px-0">
            <WhatsAppAskLink product={product} className="text-kd-secondary font-bold text-brand">
              {ui.faqWhatsapp}
            </WhatsAppAskLink>
          </p>

          <ProductCrossSell
            kicker={PC.lineKicker}
            products={related}
            heading={crossSellCopy.title}
            sub={crossSellCopy.sub}
            bundle={
              isTest
                ? undefined
                : {
                    title: HOME.bundle.title,
                    subtitle: HOME.bundle.subtitle,
                    price: bundleOffer.price,
                    save: bundleOffer.compareAt - bundleOffer.price,
                  }
            }
          />
        </ProductOfferShell>

        <HonestyBox extra={product.honestyExtra} />
      </div>
    </>
  );
}

export async function HonestyBox({ extra }: { extra?: string } = {}) {
  const locale = await getLocale();
  const ui = uiCopy(locale);
  return (
    <section id="safety" className="kd-defer px-4 pb-28 pt-2 lg:px-8 lg:pb-16">
      <div className="mx-auto max-w-6xl rounded-2xl border border-brand/10 bg-white p-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-brand" aria-hidden />
          <h2 className="text-kd-h2 font-bold text-brand-dark">{ui.honestyTitle}</h2>
        </div>
        <p className="kd-copy mt-3 text-kd-secondary text-muted">{ui.honestyBody}</p>
        {extra ? <p className="kd-copy mt-3 text-kd-secondary font-bold text-brand-dark">{extra}</p> : null}
      </div>
    </section>
  );
}
