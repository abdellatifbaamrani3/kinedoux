import type { Metadata } from "next";

import { localeFromParams } from "@/i18n/get-locale";

const META = {
  ar: {
    title: "شكراً لطلبك",
    description: "تم تسجيل طلبك من كينيدو. فريقنا غادي يعيط ليك لتأكيد التوصيل والدفع عند الاستلام.",
  },
  fr: {
    title: "Merci pour votre commande",
    description: "Votre commande Kinédoux est enregistrée. Notre équipe vous appelle pour confirmer la livraison et le paiement à la porte.",
  },
  en: {
    title: "Thank you for your order",
    description: "Your Kinédoux order is saved. Our team will call you to confirm delivery and payment at the door.",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await localeFromParams(params);
  return { ...META[locale], robots: { index: false, follow: false } };
}

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
