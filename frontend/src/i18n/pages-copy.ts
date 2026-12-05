import type { Locale } from "./locale";

/** Text for the inner-page banners and the new blocks on product, contact and thank-you pages. */
const AR = {
  collections: {
    kicker: "كل منتوجات كينيدو",
    title: "راحة جسمك، من الرقبة حتى الكعب.",
    sub: "ستة منتوجات، كل واحد لحاجة. التوصيل فابور، التأكيد من الدار البيضاء، والثمن فالصفحة هو الثمن عند الباب.",
    cta: "شوف المنتوجات",
    needCta: "ما عرفتيش شنو تختار؟",
  },
  about: {
    kicker: "Kinédoux · الدار البيضاء",
    cta: "شوف المنتوجات",
    contact: "تواصل معانا",
    productsKicker: "خط كينيدو",
  },
  contact: {
    kicker: "الدار البيضاء · 09:00–21:00",
    wa: "سولنا فالواتساب",
    form: "كتب لينا رسالة",
    cardsKicker: "كيفاش توصل لينا",
  },
  product: {
    whoKicker: "لمن",
    howKicker: "طريقة الاستعمال",
    kitKicker: "شنو كاين فالعلبة",
    compareKicker: "المقارنة",
    lineKicker: "من نفس الماركة",
    finalKicker: "جاهز تطلب؟",
  },
  thanks: {
    callKicker: "مهم باش توصلك الكولية",
    callTitle: "جاوب على المكالمة ديالنا",
    orderKicker: "الطلب ديالك",
  },
};

type Copy = typeof AR;

const FR: Copy = {
  collections: {
    kicker: "Toute la gamme Kinédoux",
    title: "Le confort du corps, de la nuque au talon.",
    sub: "Six produits, un pour chaque besoin. Livraison offerte, confirmation depuis Casablanca, et le prix affiché est celui payé à la porte.",
    cta: "Voir les produits",
    needCta: "Vous hésitez ?",
  },
  about: {
    kicker: "Kinédoux · Casablanca",
    cta: "Voir les produits",
    contact: "Nous contacter",
    productsKicker: "La gamme Kinédoux",
  },
  contact: {
    kicker: "Casablanca · 09:00–21:00",
    wa: "Écrire sur WhatsApp",
    form: "Envoyer un message",
    cardsKicker: "Comment nous joindre",
  },
  product: {
    whoKicker: "Pour qui",
    howKicker: "Utilisation",
    kitKicker: "Dans la boîte",
    compareKicker: "Comparaison",
    lineKicker: "De la même marque",
    finalKicker: "Prêt à commander ?",
  },
  thanks: {
    callKicker: "Important pour recevoir votre colis",
    callTitle: "Répondez à notre appel",
    orderKicker: "Votre commande",
  },
};

const EN: Copy = {
  collections: {
    kicker: "The whole Kinédoux range",
    title: "Body comfort, from neck to heel.",
    sub: "Six products, one for each need. Free delivery, confirmation from Casablanca, and the price on the page is the price at the door.",
    cta: "See the products",
    needCta: "Not sure which one?",
  },
  about: {
    kicker: "Kinédoux · Casablanca",
    cta: "See the products",
    contact: "Contact us",
    productsKicker: "The Kinédoux range",
  },
  contact: {
    kicker: "Casablanca · 09:00–21:00",
    wa: "Message us on WhatsApp",
    form: "Send a message",
    cardsKicker: "How to reach us",
  },
  product: {
    whoKicker: "Who it's for",
    howKicker: "How to use it",
    kitKicker: "In the box",
    compareKicker: "Comparison",
    lineKicker: "From the same brand",
    finalKicker: "Ready to order?",
  },
  thanks: {
    callKicker: "Important for your delivery",
    callTitle: "Answer our call",
    orderKicker: "Your order",
  },
};

export function pagesCopy(locale: Locale): Copy {
  return locale === "fr" ? FR : locale === "en" ? EN : AR;
}
