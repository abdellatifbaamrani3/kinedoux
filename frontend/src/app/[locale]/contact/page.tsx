import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";

import { localeFromParams } from "@/i18n/get-locale";
import { contactCopy, faqCopy } from "@/i18n/home-copy";
import { uiCopy } from "@/i18n/ui";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { TrustBar } from "@/components/home/TrustBar";
import { PageHero } from "@/components/ui/PageHero";
import { pagesCopy } from "@/i18n/pages-copy";
import { whatsappLink } from "@/lib/utils";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { ContactForm } from "./ContactForm";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const contact = contactCopy(await localeFromParams(params));
  return {
    title: contact.heroTitle,
    description: contact.heroSubtitle,
  };
}

const ICONS = [Phone, MapPin, Mail];

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await localeFromParams(params);
  const CONTACT = contactCopy(locale);
  const ui = uiCopy(locale);
  const P = pagesCopy(locale).contact;
  return (
    <>
      <PageHero
        kicker={P.kicker}
        title={CONTACT.heroTitle}
        sub={CONTACT.heroSubtitle}
        image="/images/about-trust-2.webp"
        imageAlt={CONTACT.heroTitle}
        focus="50% 40%"
        ctas={[
          { label: P.wa, href: whatsappLink(ui.whatsappMessage), external: true, tone: "whatsapp" },
          { label: P.form, href: "#message", tone: "outline" },
        ]}
      />
      <TrustBar />
      <section className="kd-container grid gap-4 py-10 md:grid-cols-3 md:gap-6">
        {CONTACT.cards.map((c, i) => {
          const Icon = ICONS[i] ?? Phone;
          return (
            <article key={c.title} className="kd-card p-5">
              <Icon className="mb-3 h-6 w-6 text-leaf-deep" />
              <h2 className="font-extrabold">{c.title}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{c.body}</p>
            </article>
          );
        })}
      </section>
      <section className="kd-container pb-8">
        <p className="mb-3 text-sm font-bold text-brand-dark">{ui.follow}</p>
        <SocialLinks locale={locale} />
      </section>
      <section id="message" className="kd-container scroll-mt-24 pb-12">
        <ContactForm />
      </section>
      <div className="kd-defer">
        <FaqAccordion items={faqCopy(locale)} title={ui.faqTitle} subtitle={ui.faqSub} />
      </div>
    </>
  );
}
