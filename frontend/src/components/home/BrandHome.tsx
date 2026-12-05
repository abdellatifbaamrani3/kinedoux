import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import type { Locale } from "@/i18n/locale";
import { localePath } from "@/i18n/locale";
import { money } from "@/i18n/money";
import { NEED_ORDER, NEED_TILE_IMAGE, brandHomeCopy } from "@/i18n/brand-home-copy";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Pick = { slug: string; nameAr: string; price: number };

function Arrow({ locale, className }: { locale: Locale; className?: string }) {
  const Icon = locale === "ar" ? ArrowLeft : ArrowRight;
  return <Icon className={className} aria-hidden />;
}

/** Brand promise as the page's h1, with four plain facts under the banner. */
export function BrandFacts({ locale, headingAs: Heading = "h1" }: { locale: Locale; headingAs?: "h1" | "h2" }) {
  const c = brandHomeCopy(locale);
  return (
    <section className="border-b border-brand/10 bg-alabaster">
      <div className="kd-container grid items-center gap-6 py-8 lg:grid-cols-[1fr_1.2fr] lg:py-10">
        <div>
          <p className="kd-kicker">{c.hero.kicker}</p>
          <Heading className="mt-2 text-balance text-2xl font-bold leading-snug text-brand-dark md:text-3xl">{c.hero.title}</Heading>
        </div>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-brand/10 ring-1 ring-brand/10 sm:grid-cols-4">
          {c.hero.facts.map((f) => (
            <div key={f.label} className="bg-white px-4 py-4">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="block font-sans text-2xl font-bold text-brand-dark">{f.value}</span>
                <span className="mt-1 block text-xs leading-5 text-muted">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Six tiles, one per need, each going to its product page. */
export function ShopByNeed({ locale, picks }: { locale: Locale; picks: Record<string, Pick> }) {
  const c = brandHomeCopy(locale);
  return (
    <section id="needs" className="kd-section scroll-mt-20 bg-white">
      <div className="kd-container">
        <SectionHeading eyebrow={c.needs.eyebrow} title={c.needs.title} sub={c.needs.sub} />
        <ul className="mt-10 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3">
          {NEED_ORDER.map((slug) => {
            const pick = picks[slug];
            if (!pick) return null;
            const item = c.needs.items[slug];
            return (
              <li key={slug}>
                <Link
                  href={localePath(`/products/${slug}`, locale)}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-alabaster ring-1 ring-brand/10 transition hover:shadow-card hover:ring-brand/30"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-sage">
                    <Image
                      src={NEED_TILE_IMAGE[slug]}
                      alt={`${item.need} — ${pick.nameAr}`}
                      fill
                      sizes="(max-width: 1024px) 46vw, 380px"
                      quality={70}
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-1 flex-col p-4 md:p-5">
                    <span className="text-lg font-bold text-brand-dark md:text-xl">{item.need}</span>
                    <span className="mt-1 text-sm leading-6 text-muted">{item.when}</span>
                    <span className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                      <span className="text-sm text-muted">
                        {pick.nameAr} · <span className="font-bold text-brand-dark">{c.needs.from} {money(pick.price, locale)}</span>
                      </span>
                      <span className="hidden items-center gap-1 text-sm font-bold text-brand sm:inline-flex">
                        {c.needs.shop}
                        <Arrow locale={locale} className="h-4 w-4" />
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** How ordering works, in three numbered steps. */
export function OrderSteps({ locale }: { locale: Locale }) {
  const c = brandHomeCopy(locale);
  return (
    <section className="kd-section bg-brand-dark">
      <div className="kd-container">
        <SectionHeading eyebrow={c.steps.eyebrow} title={c.steps.title} tone="dark" />
        <ol className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
          {c.steps.items.map((s, i) => (
            <li key={s.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-action font-sans text-base font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/75">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Closing band that sends people back to the needs grid. */
export function BrandClosing({ locale, href = "#needs" }: { locale: Locale; href?: string }) {
  const c = brandHomeCopy(locale);
  return (
    <section className="bg-sage py-20 lg:py-24">
      <div className="kd-container text-center">
        <h2 className="kd-h2 text-brand-dark">{c.closing.title}</h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-muted">{c.closing.sub}</p>
        <a href={href} className="kd-cta mx-auto mt-8 sm:w-auto">
          {c.closing.cta}
        </a>
        <p className="mt-5 text-sm text-muted">{c.closing.reassurance}</p>
      </div>
    </section>
  );
}
