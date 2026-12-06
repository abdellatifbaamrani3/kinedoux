import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export type PageHeroCta = { label: string; href: string; external?: boolean; tone?: "primary" | "outline" | "whatsapp" };

const CTA_CLASS: Record<NonNullable<PageHeroCta["tone"]>, string> = {
  primary: "kd-cta sm:w-auto",
  outline:
    "inline-flex min-h-12 items-center justify-center rounded-full border border-white/60 px-6 text-base font-bold text-white transition hover:bg-white hover:text-brand-dark",
  whatsapp: "kd-cta bg-wa text-brand-dark hover:bg-[#1ebe5d] sm:w-auto",
};

/**
 * Banner at the top of inner pages, in the same look as the home slider:
 * photo on top with the text on navy below it on phones, text over a dark fade on large screens.
 */
export function PageHero({
  kicker,
  title,
  sub,
  image,
  imageAlt,
  focus = "70% 50%",
  ctas = [],
  children,
}: {
  kicker: string;
  title: string;
  sub?: string;
  image?: string;
  imageAlt?: string;
  focus?: string;
  ctas?: PageHeroCta[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-brand-dark">
      {image ? (
        <div className="relative aspect-[16/9] w-full sm:aspect-[21/9] lg:aspect-auto lg:h-[min(62vh,520px)]">
          <Image
            src={image}
            alt={imageAlt ?? ""}
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover"
            style={{ objectPosition: focus }}
          />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-black/75 via-black/35 to-transparent lg:block" />
        </div>
      ) : null}

      <div
        className={
          image
            ? "px-5 pb-8 pt-6 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[50%] lg:items-center lg:px-0 lg:py-0"
            : "px-5 py-12 lg:py-16"
        }
      >
        <div
          className={
            image
              ? "kd-container lg:max-w-none lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-8"
              : "kd-container"
          }
        >
          <p className="kd-kicker text-leaf">{kicker}</p>
          <h1 className="mt-2 text-balance text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">{title}</h1>
          {sub ? <p className="mt-3 max-w-xl text-base leading-7 text-white/85 lg:text-lg lg:leading-8">{sub}</p> : null}
          {ctas.length ? (
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {ctas.map((c) =>
                c.external ? (
                  <a key={c.href} href={c.href} className={CTA_CLASS[c.tone ?? "primary"]} rel="noopener">
                    {c.label}
                  </a>
                ) : (
                  <Link key={c.href} href={c.href} className={CTA_CLASS[c.tone ?? "primary"]}>
                    {c.label}
                  </Link>
                ),
              )}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
