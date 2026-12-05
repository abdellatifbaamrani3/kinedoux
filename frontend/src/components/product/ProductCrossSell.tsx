"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import type { Product } from "@/data/products";
import { useLocale } from "@/i18n/locale-context";
import { localePath } from "@/i18n/locale";
import { money } from "@/i18n/money";
import { uiCopy } from "@/i18n/ui";
import { useOfferActions } from "./offer-context";

export function ProductCrossSell({
  kicker,
  products,
  heading,
  sub,
  bundle,
}: {
  kicker?: string;
  products: Product[];
  heading: string;
  sub: string;
  bundle?: { title: string; subtitle: string; price: number; save: number };
}) {
  const locale = useLocale();
  const ui = uiCopy(locale);
  const { selectBundle } = useOfferActions();
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section id="line" className="kd-defer py-6">
      <div className="px-4 lg:px-0">
        {kicker ? <p className="kd-kicker">{kicker}</p> : null}
        <h2 className="mt-1 text-kd-h2 font-bold text-brand-dark">{heading}</h2>
        <p className="kd-copy mt-2 text-kd-secondary text-muted">{sub}</p>
      </div>
      <ul className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0">
        {products.map((item) => (
          <li key={item.slug} className="w-[62%] shrink-0 snap-start sm:w-[40%] lg:w-auto">
            <Link
              href={localePath(`/products/${item.slug}`, locale)}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-brand/10 transition hover:shadow-card hover:ring-brand/30"
            >
              <span className="relative block aspect-square overflow-hidden bg-sage">
                <Image
                  src={item.image}
                  alt={item.nameAr}
                  fill
                  sizes="(max-width: 640px) 62vw, (max-width: 1024px) 40vw, 300px"
                  quality={60}
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="flex flex-1 flex-col p-3">
                <span className="block text-kd-h3 font-bold text-brand-dark">{item.nameAr}</span>
                <span className="mt-1 block text-kd-small leading-6 text-muted">{item.outcome}</span>
                <span className="mt-auto flex items-center justify-between gap-2 pt-3">
                  <span className="text-kd-body font-bold tabular-nums text-brand-dark">{money(item.price, locale)}</span>
                  <Arrow className="h-4 w-4 text-brand" aria-hidden />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {bundle ? (
        <div className="px-4 lg:px-0">
          <article className="mt-4 flex flex-col rounded-2xl bg-brand-dark p-5 text-white">
            <p className="kd-kicker text-leaf">{ui.tileBundle}</p>
            <h3 className="mt-1 text-kd-h3 font-bold">{bundle.title}</h3>
            <p className="kd-copy mt-2 text-kd-secondary text-white/75">{bundle.subtitle}</p>
            <p className="mt-3 flex flex-wrap items-baseline gap-2">
              <span className="text-kd-price font-bold tabular-nums text-leaf">{money(bundle.price, locale)}</span>
              <span className="rounded-full bg-leaf px-2.5 py-0.5 text-kd-small font-bold text-brand-dark">
                {ui.offerSave(bundle.save.toLocaleString("en-US"))}
              </span>
            </p>
            <button
              type="button"
              className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-action px-4 text-kd-button font-bold text-white hover:bg-action-hover"
              onClick={selectBundle}
            >
              {ui.orderCta(money(bundle.price, locale))}
            </button>
          </article>
        </div>
      ) : null}
    </section>
  );
}
