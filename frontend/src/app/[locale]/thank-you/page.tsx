"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { getProduct } from "@/data/products";
import { CONFIRMATION_PHONE } from "@/data/order-upgrade";
import { useLocale } from "@/i18n/locale-context";
import { localePath } from "@/i18n/locale";
import { money } from "@/i18n/money";
import { uiCopy } from "@/i18n/ui";
import { localizeProduct } from "@/i18n/products-copy";
import { Check, Phone, Truck } from "lucide-react";
import { pagesCopy } from "@/i18n/pages-copy";
import { api, type ApiOrder, type ApiOrderPublic } from "@/lib/api";
import { thumbImg } from "@/lib/img";
import { fireBrowserPurchase } from "@/lib/tracking";
import { whatsappLink } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";

function ThankYouInner() {
  const locale = useLocale();
  const ui = uiCopy(locale);
  const T = pagesCopy(locale).thanks;
  const params = useSearchParams();
  const orderId = params.get("order_id");
  const last = useCartStore((s) => s.lastConfirmedOrder);
  const [order, setOrder] = useState<ApiOrderPublic | null>(null);
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const [addState, setAddState] = useState<"idle" | "added" | "failed">("idle");

  useEffect(() => {
    if (!orderId) return;
    let cancelled = false;
    api
      .getOrder(orderId)
      .then((o) => {
        if (cancelled) return;
        setOrder(o);
        const key = `kd_purchase_${o.id}`;
        if (typeof sessionStorage !== "undefined" && !sessionStorage.getItem(key) && o.event_id) {
          sessionStorage.setItem(key, "1");
          fireBrowserPurchase({
            eventId: o.event_id,
            orderNumber: o.order_number,
            totalMad: o.total_mad,
            currency: o.currency,
            items: o.items.map((i) => ({
              slug: i.product_slug,
              name: i.title_ar,
              quantity: i.quantity * i.units,
              price: i.price_mad,
            })),
          });
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [orderId]);

  // Dev only: /thank-you?preview=1 shows a sample order with two add-on offers, to check the layout.
  const preview = process.env.NODE_ENV !== "production" && params.get("preview") === "1" && !orderId;
  const [sample, setSample] = useState<ApiOrderPublic | null>(() => (preview ? sampleOrder() : null));
  const view = order ?? sample;
  const number = view?.order_number || last?.orderNumber;
  const total = view?.total_mad ?? last?.totalMad;
  const first = view?.customer_first_name || last?.customerName.split(" ")[0] || "";
  const items = view?.items ?? [];
  const wa = whatsappLink(ui.thanksWaMessage(first, number || ""));
  const offers =
    view && !view.upsell_added
      ? view.upsell_offers?.length
        ? view.upsell_offers
        : view.upsell_offer
          ? [view.upsell_offer]
          : []
      : [];

  function applyUpsell(done: ApiOrder) {
    setOrder((prev) =>
      prev
        ? {
            ...prev,
            status: done.status,
            total_mad: done.total_mad,
            upsell_added: done.upsell_added,
            items: done.items,
            upsell_offer: done.upsell_added ? null : prev.upsell_offer,
            upsell_offers: done.upsell_added ? [] : prev.upsell_offers,
          }
        : prev,
    );
    setAddState(done.upsell_added ? "added" : "failed");
  }

  async function addUpsell(slug: string) {
    if (busySlug) return;
    if (!orderId) {
      if (sample) {
        const offer = offers.find((o) => o.product_slug === slug);
        if (!offer) return;
        setSample({
          ...sample,
          upsell_added: true,
          total_mad: sample.total_mad + offer.price_mad,
          items: [...sample.items, { ...sample.items[0], product_slug: slug, title_ar: offer.title_ar, price_mad: offer.price_mad, is_upsell: true }],
          upsell_offer: null,
          upsell_offers: [],
        });
        setAddState("added");
      }
      return;
    }
    setBusySlug(slug);
    try {
      const done = await api.decideUpsell(orderId, {
        accepted: true,
        upsell_product_slug: slug,
        purchase_event_id: order?.event_id ?? undefined,
      });
      applyUpsell(done);
    } catch {
      setAddState("failed");
    } finally {
      setBusySlug(null);
    }
  }

  const price = (n: number) => (locale === "ar" ? `${n.toLocaleString("en-US")} درهم` : money(n, locale));
  const callTitle = CONFIRMATION_PHONE ? ui.thanksCallFrom(CONFIRMATION_PHONE) : ui.thanksCall;
  const product = (slug: string) => {
    const base = getProduct(slug);
    return base ? localizeProduct(base, locale) : undefined;
  };

  return (
    <>
      <section className="bg-brand-dark">
        <div className="kd-container max-w-xl py-10 text-center md:py-14">
          <p className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-leaf text-2xl font-bold text-brand-dark" aria-hidden>
            ✓
          </p>
          <h1 className="mt-4 text-balance text-3xl font-bold leading-tight text-white md:text-4xl">
            {first ? ui.thanksNamed(`⁨${first}⁩`) : ui.thanksTitle}
          </h1>

          {number ? (
            <div className="mx-auto mt-6 rounded-2xl bg-white p-4 text-start">
              <div className="flex items-center justify-between gap-3">
                <p className="kd-kicker">{T.orderKicker}</p>
                <p className="font-sans text-kd-small font-medium tabular-nums text-muted">
                  {T.orderNo} {number}
                </p>
              </div>
              {items.length ? (
                <ul className="mt-3 space-y-3">
                  {items.map((item, i) => {
                    const p = product(item.product_slug);
                    const thumb = p?.gallery[0]?.src || p?.image;
                    const name = locale === "ar" ? item.title_ar : p?.nameAr ?? item.title_ar;
                    return (
                      <li key={`${item.product_slug}-${i}`} className="flex items-center gap-3">
                        {thumb ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img {...thumbImg(thumb, 56)} alt="" className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                        ) : null}
                        <span className="min-w-0 flex-1">
                          <span className="block text-kd-secondary font-bold leading-6 text-brand-dark">{name}</span>
                          {item.is_upsell ? <span className="text-kd-small font-medium text-brand">{T.addedTitle}</span> : null}
                        </span>
                        <span className="shrink-0 text-kd-secondary font-bold tabular-nums text-brand-dark">{price(item.price_mad)}</span>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
              {total != null ? (
                <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-brand/10 pt-4">
                  <span className="text-kd-secondary font-bold text-brand-dark">{T.totalLabel}</span>
                  <span className="text-2xl font-bold tabular-nums text-brand-dark">{price(total)}</span>
                </div>
              ) : null}
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {T.chips.map((chip) => (
                  <li key={chip} className="rounded-full bg-sage px-2.5 py-1 text-kd-small font-medium text-brand">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-6 text-sm text-white/80">{ui.orderMissing}</p>
          )}
        </div>
      </section>

      <section className="bg-alabaster">
        <div className="kd-container max-w-xl py-8 md:py-10">
          <div className="rounded-2xl border-2 border-action bg-white p-5 shadow-card">
            <p className="kd-kicker text-action">{T.callKicker}</p>
            <h2 className="mt-2 text-kd-h2 font-bold text-brand-dark">{T.callTitle}</h2>
            <p className="mt-2 flex items-center gap-2 text-kd-secondary font-bold text-brand-dark">
              <Phone className="h-4 w-4 shrink-0 text-action" aria-hidden />
              {callTitle}
            </p>
            <p className="mt-2 text-kd-secondary text-muted">{ui.thanksAnswer}</p>

            <p className="mt-5 text-kd-small font-bold text-brand-dark">{T.readyKicker}</p>
            <ul className="mt-2 space-y-2">
              {T.ready(total != null ? price(total) : "").map((line) => (
                <li key={line} className="flex items-start gap-2 text-kd-secondary text-brand-dark">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden />
                  {line}
                </li>
              ))}
            </ul>

            {CONFIRMATION_PHONE ? (
              <button type="button" className="kd-cta-secondary mt-5 w-full" onClick={() => downloadVCard(CONFIRMATION_PHONE)}>
                {ui.thanksSave}
              </button>
            ) : null}
            <p className="mt-5 text-kd-small font-medium text-muted">{T.waOr}</p>
            <a href={wa} className="kd-cta mt-2 bg-wa text-brand-dark hover:bg-[#1ebe5d]">
              {ui.thanksWa}
            </a>
          </div>

          {offers.length ? (
            <div className="mt-10">
              <p className="kd-kicker">{T.upsellKicker}</p>
              <h2 className="mt-1 text-kd-h2 font-bold text-brand-dark">{T.upsellTitle}</h2>
              <p className="mt-2 text-kd-secondary text-muted">{T.upsellSub}</p>
              <div className="mt-4 space-y-4">
                {offers.map((offer) => {
                  const copy = ui.thanksUpsellOffers[offer.product_slug as keyof typeof ui.thanksUpsellOffers];
                  const p = product(offer.product_slug);
                  const image = p?.gallery[0]?.src || p?.image;
                  const title = copy?.title ?? p?.nameAr ?? offer.title_ar;
                  const saved = offer.compare_at_mad - offer.price_mad;
                  return (
                    <article key={offer.product_slug} className="overflow-hidden rounded-2xl bg-white ring-1 ring-brand/15 shadow-card">
                      <div className="flex gap-4 p-4">
                        {image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img {...thumbImg(image, 112)} alt={title} className="h-28 w-28 shrink-0 rounded-xl object-cover" />
                        ) : null}
                        <div className="min-w-0">
                          <h3 className="text-kd-h3 font-bold text-brand-dark">{title}</h3>
                          {p?.outcome ? <p className="mt-1 text-kd-small leading-6 text-muted">{p.outcome}</p> : null}
                          <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <span className="text-xl font-bold tabular-nums text-brand">+{price(offer.price_mad)}</span>
                            <span className="text-kd-small tabular-nums text-muted line-through">{price(offer.compare_at_mad)}</span>
                          </p>
                          {saved > 0 ? (
                            <span className="mt-1 inline-block rounded-full bg-action/10 px-2.5 py-0.5 text-kd-small font-bold text-action">
                              {T.save(price(saved))}
                            </span>
                          ) : null}
                        </div>
                      </div>
                      <ul className="flex flex-wrap gap-x-4 gap-y-1 border-t border-brand/10 bg-sage/40 px-4 py-2">
                        {T.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-1 text-kd-small font-medium text-brand-dark">
                            <Check className="h-3.5 w-3.5 text-brand" aria-hidden />
                            {perk}
                          </li>
                        ))}
                      </ul>
                      <div className="p-4 pt-3">
                        <button
                          type="button"
                          className="kd-cta"
                          disabled={busySlug != null}
                          onClick={() => void addUpsell(offer.product_slug)}
                        >
                          {busySlug === offer.product_slug ? ui.thanksUpsellBusy : ui.thanksUpsellYes(price(offer.price_mad))}
                        </button>
                        {total != null ? (
                          <p className="mt-2 text-center text-kd-small font-medium text-muted">{T.newTotal(price(total + offer.price_mad))}</p>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
              <p className="mt-3 text-kd-small leading-6 text-muted">
                {addState === "failed" ? ui.thanksUpsellFail : offers.length > 1 ? T.pickOne : ui.thanksUpsellNote}
              </p>
            </div>
          ) : null}

          {addState === "added" && total != null ? (
            <div className="mt-6 flex gap-3 rounded-2xl bg-sage p-4 ring-1 ring-brand/20">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-white" aria-hidden>
                <Check className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-bold text-brand-dark">{T.addedTitle}</span>
                <span className="mt-1 block text-kd-small leading-6 text-muted">{T.addedBody(price(total))}</span>
              </span>
            </div>
          ) : null}

          <h2 className="mt-10 text-kd-h2 font-bold text-brand-dark">{ui.thanksNow}</h2>
          <ol className="mt-3 space-y-3">
            {ui.thanksSteps.slice(1).map((step, i) => (
              <li key={step.title} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-brand/10">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-action text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="block font-extrabold text-brand-dark">{step.title}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 flex items-start gap-2 text-kd-small leading-6 text-muted">
            <Truck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
            {T.timing}
          </p>

          <Link href={localePath("/", locale)} className="kd-cta-secondary mt-8 w-full">
            {ui.thanksHome}
          </Link>
        </div>
      </section>
    </>
  );
}

/** A made-up order for the dev preview only. Never shown in production. */
function sampleOrder(): ApiOrderPublic {
  const item = {
    product_slug: "kenidoux-palma",
    offer_id: "single",
    title_ar: "كينيدو بالما — جهاز واحد",
    quantity: 1,
    units: 1,
    price_mad: 287,
    compare_at_mad: null,
    is_cross_sell: false,
    is_upsell: false,
  };
  return {
    id: "preview",
    order_number: "KD-PREVIEW",
    status: "confirmed",
    customer_first_name: "Test",
    total_mad: 287,
    currency: "MAD",
    upsell_added: false,
    items: [item],
    event_id: null,
    upsell_offer: null,
    upsell_offers: [
      { product_slug: "kenidoux-calma", title_ar: "كينيدو كالما", headline_ar: "", pitch_ar: "", price_mad: 199, compare_at_mad: 349 },
      { product_slug: "kenidoux-posta", title_ar: "كينيدو بوسطا", headline_ar: "", pitch_ar: "", price_mad: 229, compare_at_mad: 379 },
    ],
  };
}

function downloadVCard(phone: string) {
  const card = ["BEGIN:VCARD", "VERSION:3.0", "FN:Kinédoux كينيدو", "ORG:Kinédoux", `TEL;TYPE=CELL:${phone}`, "END:VCARD"].join(
    "\r\n",
  );
  const file = new Blob([card], { type: "text/vcard" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "kinedoux.vcf";
  link.click();
  URL.revokeObjectURL(url);
}

function ThankYouLoading() {
  const ui = uiCopy(useLocale());
  return <p className="kd-container py-20 text-center">{ui.thanksLoading}</p>;
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={<ThankYouLoading />}>
      <ThankYouInner />
    </Suspense>
  );
}
