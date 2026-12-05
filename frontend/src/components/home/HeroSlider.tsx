"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type HeroSlide = {
  id: string;
  image: string;
  alt: string;
  /** Where the subject sits, so mobile crops keep it in frame (CSS object-position). */
  focus: string;
  eyebrow: string;
  title: string;
  sub: string;
  ctas: { label: string; href: string }[];
};

const AUTO_MS = 6000;

/**
 * Full-width banner that slides by itself, by swipe, by arrows or by dots.
 * It pauses while hovered or focused, stops for good once the visitor swipes or clicks it, and never moves for reduced-motion users.
 */
export function HeroSlider({
  slides,
  rtl,
  labels,
}: {
  slides: HeroSlide[];
  rtl: boolean;
  labels: { prev: string; next: string; slide: string; region: string };
}) {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const startX = useRef<number | null>(null);
  const count = slides.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const stop = () => setAuto(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);

  useEffect(() => {
    if (!auto || hover) return;
    const t = window.setTimeout(() => go(index + 1), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [auto, hover, index, go]);

  // In Arabic the "next" slide comes from the left, as the text reads.
  const forward = rtl ? -1 : 1;

  return (
    <section
      className="relative overflow-hidden bg-brand-dark"
      aria-roledescription="carousel"
      aria-label={labels.region}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onTouchStart={(e) => {
        stop();
        startX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) < 40) return;
        go(index + (dx < 0 ? forward : -forward));
      }}
    >
      <div
        dir="ltr"
        className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(${(rtl ? 1 : -1) * index * 100}%)`, flexDirection: rtl ? "row-reverse" : "row" }}
      >
        {slides.map((s, i) => (
          <div
            key={s.id}
            dir={rtl ? "rtl" : "ltr"}
            className="relative w-full shrink-0"
            role="group"
            aria-roledescription="slide"
            aria-label={`${labels.slide} ${i + 1} / ${count}`}
            aria-hidden={i !== index}
          >
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-auto lg:h-[min(78vh,640px)]">
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="100vw"
                quality={70}
                priority={i === 0}
                loading={i === 0 ? undefined : "lazy"}
                className="object-cover"
                style={{ objectPosition: s.focus }}
              />
              <div className="absolute inset-0 hidden bg-gradient-to-r from-black/75 via-black/35 to-transparent lg:block" />
            </div>

            <div className="bg-brand-dark px-5 pb-8 pt-6 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[48%] lg:items-center lg:bg-transparent lg:px-0 lg:py-0">
              <div className="kd-container lg:max-w-none lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-8">
                <p className="kd-kicker text-leaf">{s.eyebrow}</p>
                <h2 className="mt-2 text-balance text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">{s.title}</h2>
                <p className="mt-3 max-w-xl text-base leading-7 text-white/85 lg:text-lg lg:leading-8">{s.sub}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  {s.ctas.map((c, j) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      tabIndex={i === index ? 0 : -1}
                      className={
                        j === 0
                          ? "kd-cta sm:w-auto"
                          : "inline-flex min-h-12 items-center justify-center rounded-full border border-white/60 px-6 text-base font-bold text-white transition hover:bg-white hover:text-brand-dark"
                      }
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-[calc(75vw-2.5rem)] flex justify-center sm:top-[calc(56.25vw-2.5rem)] lg:bottom-6 lg:top-auto">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-black/35 px-3 py-2 backdrop-blur">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`${labels.slide} ${i + 1}`}
              aria-current={i === index}
              onClick={() => {
                stop();
                go(i);
              }}
              className={`h-2.5 rounded-full transition-all ${i === index ? "w-7 bg-white" : "w-2.5 bg-white/50"}`}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label={rtl ? labels.next : labels.prev}
        onClick={() => {
          stop();
          go(index + (rtl ? 1 : -1));
        }}
        className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-dark shadow-card hover:bg-white lg:flex"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden />
      </button>
      <button
        type="button"
        aria-label={rtl ? labels.prev : labels.next}
        onClick={() => {
          stop();
          go(index + (rtl ? -1 : 1));
        }}
        className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-dark shadow-card hover:bg-white lg:flex"
      >
        <ChevronRight className="h-5 w-5" aria-hidden />
      </button>
    </section>
  );
}
