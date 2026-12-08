import type { Locale } from "./locale";

/** Text for the inner-page banners and the new blocks on product, contact and thank-you pages. */
const AR = {
  collections: {
    kicker: "كل منتوجات كينيدو",
    title: "راحة جسمك، من الرقبة حتى الكعب.",
    sub: "تمن منتوجات، كل واحد لحاجة. التوصيل فابور، التأكيد من الدار البيضاء، والثمن فالصفحة هو الثمن عند الباب.",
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
    orderNo: "رقم الطلب",
    totalLabel: "المبلغ عند الباب",
    chips: ["التوصيل فابور", "الخلاص عند الباب", "تبديل فابور فـ 14 يوم"],
    upsellKicker: "زيد مع نفس الكولية",
    upsellTitle: "كمّل راحتك بثمن خاص لهاد الطلب",
    upsellSub: "كيتزاد لنفس الطلب، كيوصل فنفس الكولية، وكتخلّص الكل عند الباب.",
    perks: ["نفس الكولية", "بلا توصيل زايد", "الخلاص عند الباب"],
    save: (amount: string) => `وفّر ${amount}`,
    newTotal: (amount: string) => `المجموع غادي يولي ${amount}`,
    pickOne: "تقدر تزيد واحد من هادو مع هاد الطلب.",
    addedTitle: "تزاد للطلب ديالك",
    addedBody: (amount: string) => `المبلغ الجديد عند الباب: ${amount}. غادي نأكدوه معاك فالمكالمة.`,
    readyKicker: "باش توصلك بلا مشكل",
    ready: (amount: string) => [
      "خلّي التيليفون قريب منك، حتى إلا عيطنا من رقم ما عارفوش.",
      `وجّد المبلغ: ${amount}.`,
      "طلب تشوف المنتوج قبل ما تخلّص.",
    ],
    waOr: "بغيتي تأكد دابا؟",
    timing: "التوصيل: 24–48 ساعة بعد التأكيد فالمدن الكبرى، وباقي المدن كنحددو النهار فالمكالمة.",
  },
};

type Copy = typeof AR;

const FR: Copy = {
  collections: {
    kicker: "Toute la gamme Kinédoux",
    title: "Le confort du corps, de la nuque au talon.",
    sub: "Huit produits, un pour chaque besoin. Livraison offerte, confirmation depuis Casablanca, et le prix affiché est celui payé à la porte.",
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
    orderNo: "N° de commande",
    totalLabel: "À payer à la porte",
    chips: ["Livraison offerte", "Paiement à la porte", "Échange offert sous 14 jours"],
    upsellKicker: "Dans le même colis",
    upsellTitle: "Complétez votre confort, à un prix réservé à cette commande",
    upsellSub: "Ajouté à la même commande, livré dans le même colis, et tout se paie à la porte.",
    perks: ["Même colis", "Sans livraison en plus", "Paiement à la porte"],
    save: (amount: string) => `${amount} d’économie`,
    newTotal: (amount: string) => `Le total passe à ${amount}`,
    pickOne: "Vous pouvez en ajouter un à cette commande.",
    addedTitle: "Ajouté à votre commande",
    addedBody: (amount: string) => `Nouveau total à la porte : ${amount}. On le confirme avec vous pendant l’appel.`,
    readyKicker: "Pour une livraison sans souci",
    ready: (amount: string) => [
      "Gardez le téléphone près de vous, même si on appelle d’un numéro inconnu.",
      `Préparez le montant : ${amount}.`,
      "Demandez à voir le produit avant de payer.",
    ],
    waOr: "Vous voulez confirmer tout de suite ?",
    timing: "Livraison : 24–48 h après confirmation dans les grandes villes ; ailleurs, le jour est fixé à l’appel.",
  },
};

const EN: Copy = {
  collections: {
    kicker: "The whole Kinédoux range",
    title: "Body comfort, from neck to heel.",
    sub: "Eight products, one for each need. Free delivery, confirmation from Casablanca, and the price on the page is the price at the door.",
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
    orderNo: "Order no.",
    totalLabel: "To pay at the door",
    chips: ["Free delivery", "Pay at the door", "Free exchange within 14 days"],
    upsellKicker: "In the same box",
    upsellTitle: "Complete your comfort, at a price just for this order",
    upsellSub: "Added to the same order, delivered in the same box, and you pay for everything at the door.",
    perks: ["Same box", "No extra delivery", "Pay at the door"],
    save: (amount: string) => `Save ${amount}`,
    newTotal: (amount: string) => `Your total becomes ${amount}`,
    pickOne: "You can add one of these to this order.",
    addedTitle: "Added to your order",
    addedBody: (amount: string) => `New total at the door: ${amount}. We confirm it with you on the call.`,
    readyKicker: "For a smooth delivery",
    ready: (amount: string) => [
      "Keep your phone close, even if we call from a number you don’t know.",
      `Have the amount ready: ${amount}.`,
      "Ask to see the product before you pay.",
    ],
    waOr: "Want to confirm right now?",
    timing: "Delivery: 24–48 hours after confirmation in major cities; elsewhere, the day is set on the call.",
  },
};

export function pagesCopy(locale: Locale): Copy {
  return locale === "fr" ? FR : locale === "en" ? EN : AR;
}
