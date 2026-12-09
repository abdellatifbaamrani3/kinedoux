import type { Locale } from "@/i18n/locale";

/** Brand-level home page copy: hero, shop-by-need tiles, ordering steps, closing band. */

type NeedKey = "kenidoux-lumba" | "kenidoux-posta" | "kenidoux-calma" | "kenidoux-palma" | "kenidoux-talona" | "kenidoux-dorma" | "kenidoux-rosa" | "kenidoux-genua";

export const NEED_ORDER: NeedKey[] = [
  "kenidoux-lumba",
  "kenidoux-palma",
  "kenidoux-posta",
  "kenidoux-calma",
  "kenidoux-talona",
  "kenidoux-dorma",
  "kenidoux-rosa",
  "kenidoux-genua",
];

/** Second photo per product for the needs grid, so it doesn't repeat the hero mosaic. */
export const NEED_TILE_IMAGE: Record<NeedKey, string> = {
  "kenidoux-lumba": "/images/home/need-lumba.webp",
  "kenidoux-posta": "/images/home/need-posta.webp",
  "kenidoux-calma": "/images/home/need-calma.webp",
  "kenidoux-palma": "/images/home/need-palma.webp",
  "kenidoux-talona": "/images/home/need-talona-v2.webp",
  "kenidoux-dorma": "/images/home/need-dorma.webp",
  "kenidoux-rosa": "/images/home/need-rosa.webp",
  "kenidoux-genua": "/images/home/need-genua-v2.webp",
};

type SlideCopy = { eyebrow: string; title: string; sub: string; alt: string; ctas: string[] };

type Copy = {
  slider: {
    labels: { prev: string; next: string; slide: string; region: string };
    gift: SlideCopy;
    fresh: SlideCopy;
    drive: SlideCopy;
  };
  hero: {
    kicker: string;
    title: string;
    sub: string;
    cta: string;
    quizCta: string;
    facts: { value: string; label: string }[];
  };
  needs: {
    eyebrow: string;
    title: string;
    sub: string;
    from: string;
    shop: string;
    items: Record<NeedKey, { need: string; when: string }>;
  };
  steps: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
  };
  closing: { title: string; sub: string; cta: string; reassurance: string };
};

const AR: Copy = {
  slider: {
    labels: { prev: "السابق", next: "التالي", slide: "شريحة", region: "عروض كينيدو" },
    gift: {
      eyebrow: "هدية للواليدين",
      title: "عطي للواليد لحظة راحة كل عشية.",
      sub: "كينيدو بالما: تدليك الرقبة والكتاف مع دفء خفيف، وهو جالس ولا راقد. كتوصل للباب، والخلاص عند الاستلام.",
      alt: "أب مغربي مرتاح فالصالون وجهاز بالما على رقبتو، وبنتو حداه",
      ctas: ["اطلب بالما — {palma}", "هدايا أخرى"],
    },
    fresh: {
      eyebrow: "جديد عند كينيدو",
      title: "راحة من الصباح حتى الليل.",
      sub: "طالونا على الكعب فالنهار، ومخدة دورما بين الركابي فالليل.",
      alt: "امرأة مغربية ناعسة على جنبها ومخدة دورما بين ركابيها، وزوج طالونا الزرق فوق الطابلة",
      ctas: ["طالونا — من {talona}", "دورما — من {dorma}"],
    },
    drive: {
      eyebrow: "للسائقين والجلسة الطويلة",
      title: "ظهرك خدام معاك النهار كامل.",
      sub: "كينيدو لومبا: حزام هوائي لأسفل الظهر، كتنفخو بضغطات وأنت جالس ولا سايق.",
      alt: "سائق مغربي فالطوموبيل لابس حزام لومبا على أسفل الظهر",
      ctas: ["اطلب لومبا — {lumba}", "كيفاش كيخدم"],
    },
  },
  hero: {
    kicker: "كينيدو · ماركة مغربية من الدار البيضاء",
    title: "راحة جسمك كل نهار، من الرقبة حتى الكعب.",
    sub: "منتوجات بسيطة للظهر، الوقفة، الكتاف، الرقبة، الكعب والنعاس، مع دليل بالدارجة. كنعيطو ليك من كازا قبل الإرسال، وكتخلّص ملي الكولية فيدك.",
    cta: "تسوّق حسب الحاجة",
    quizCta: "ما عرفتيش منين تبدا؟ جاوب على سؤالين",
    facts: [
      { value: "8", label: "منتوجات للراحة اليومية" },
      { value: "0 د.م", label: "مصاريف التوصيل" },
      { value: "14 يوم", label: "تبديل فابور" },
      { value: "7/7", label: "مكتب كازا، 09:00–21:00" },
    ],
  },
  needs: {
    eyebrow: "تسوّق حسب الحاجة",
    title: "فين كتحس بالعيا؟ بدا من تما.",
    sub: "كل منتوج كيخدم حاجة وحدة مزيان. اختار البلاصة اللي كتعياك أكثر.",
    from: "من",
    shop: "شوف المنتوج",
    items: {
      "kenidoux-lumba": { need: "أسفل الظهر", when: "بعد السياقة والجلسة الطويلة" },
      "kenidoux-posta": { need: "الوقفة", when: "قدام البيسي والتيليفون" },
      "kenidoux-calma": { need: "الكتاف والظهر", when: "استرخاء دافئ فالعشية" },
      "kenidoux-palma": { need: "الرقبة والكتاف", when: "تدليك وأنت جالس ولا راقد" },
      "kenidoux-talona": { need: "الكعب", when: "النهار كامل واقف ولا كتمشي" },
      "kenidoux-dorma": { need: "النعاس على الجنب", when: "مخدة بين الركابي فالليل" },
      "kenidoux-rosa": { need: "دفء الكرش", when: "حزام دافي بلا خيط، فأيام الدورة ولا البرد" },
      "kenidoux-genua": { need: "الركابي فالبرد", when: "ركابيات مبطنين بالفرو للشتا" },
    },
  },
  steps: {
    eyebrow: "كيفاش كتطلب",
    title: "3 خطوات، بلا مفاجآت",
    items: [
      {
        title: "اختار وكتب الاسم والرقم",
        body: "بلا حساب وبلا كارطة بنكية. الثمن اللي كتشوف فالصفحة هو اللي كتخلّص.",
      },
      {
        title: "كنعيطو ليك من كازا",
        body: "كنأكدو الطلب، العنوان ونهار التوصيل. إلا ما جاوبتيش، ما كنصيفطوش.",
      },
      {
        title: "خلّص ملي الكولية فيدك",
        body: "24–48 ساعة فالمدن الكبرى. تبديل فابور فـ 14 يوم إلا القياس ما جا، ولا وصل ناقص ولا معطوب.",
      },
    ],
  },
  closing: {
    title: "اختار الراحة اللي ناقصاك اليوم.",
    sub: "توصيل مجاني، تأكيد من الدار البيضاء، والثمن فالصفحة هو الثمن عند الباب.",
    cta: "شوف المنتوجات",
    reassurance: "تبديل فابور فـ 14 يوم · بلا مصروف زايد",
  },
};

const FR: Copy = {
  slider: {
    labels: { prev: "Précédent", next: "Suivant", slide: "Diapositive", region: "Offres Kinédoux" },
    gift: {
      eyebrow: "Un cadeau pour vos parents",
      title: "Offrez à votre père un moment de détente chaque soir.",
      sub: "Kinédoux Palma : massage de la nuque et des épaules avec une chaleur douce, assis ou allongé. Livré à la porte, payé à la réception.",
      alt: "Un père marocain détendu au salon avec Palma sur la nuque, sa fille près de lui",
      ctas: ["Commander Palma — {palma}", "Autres idées cadeaux"],
    },
    fresh: {
      eyebrow: "Nouveau chez Kinédoux",
      title: "Le confort du matin jusqu’au soir.",
      sub: "Les protège-talons Talona pour la journée, et le coussin Dorma entre les genoux la nuit.",
      alt: "Une femme marocaine allongée sur le côté, le coussin Dorma entre les genoux, les protège-talons Talona bleus sur la table de nuit",
      ctas: ["Talona — dès {talona}", "Dorma — dès {dorma}"],
    },
    drive: {
      eyebrow: "Pour la conduite et les longues heures assis",
      title: "Votre dos travaille avec vous toute la journée.",
      sub: "Kinédoux Lumba : ceinture à air pour le bas du dos, gonflée en quelques pressions, assis ou au volant.",
      alt: "Un conducteur marocain en voiture portant la ceinture Lumba",
      ctas: ["Commander Lumba — {lumba}", "Comment ça marche"],
    },
  },
  hero: {
    kicker: "Kinédoux · marque marocaine, Casablanca",
    title: "Le confort de votre corps, chaque jour. De la nuque au talon.",
    sub: "Des produits simples pour le dos, la posture, les épaules, la nuque, les talons et le sommeil, avec un guide clair. On vous appelle de Casa avant l’envoi, et vous payez à la réception.",
    cta: "Acheter par besoin",
    quizCta: "Pas sûr ? Répondez à deux questions",
    facts: [
      { value: "8", label: "produits de confort au quotidien" },
      { value: "0 DH", label: "de frais de livraison" },
      { value: "14 j", label: "d’échange offert" },
      { value: "7j/7", label: "équipe à Casa, 09:00–21:00" },
    ],
  },
  needs: {
    eyebrow: "Acheter par besoin",
    title: "Où sentez-vous la fatigue ? Commencez par là.",
    sub: "Chaque produit fait une seule chose, bien. Choisissez la zone qui vous gêne le plus.",
    from: "dès",
    shop: "Voir le produit",
    items: {
      "kenidoux-lumba": { need: "Bas du dos", when: "Après la conduite ou une longue position assise" },
      "kenidoux-posta": { need: "Posture", when: "Devant l’ordinateur et le téléphone" },
      "kenidoux-calma": { need: "Épaules et dos", when: "Une détente chaude le soir" },
      "kenidoux-palma": { need: "Nuque et épaules", when: "Massage assis ou allongé" },
      "kenidoux-talona": { need: "Talons", when: "Toute la journée debout ou en marche" },
      "kenidoux-dorma": { need: "Sommeil sur le côté", when: "Un coussin entre les genoux la nuit" },
      "kenidoux-rosa": { need: "Chaleur du ventre", when: "Une ceinture chauffante sans fil, pendant les règles ou le froid" },
      "kenidoux-genua": { need: "Genoux au froid", when: "Des genouillères doublées pour l’hiver" },
    },
  },
  steps: {
    eyebrow: "Comment commander",
    title: "3 étapes, sans surprise",
    items: [
      {
        title: "Choisissez, laissez nom et numéro",
        body: "Pas de compte ni de carte bancaire. Le prix de la page est le prix que vous payez.",
      },
      {
        title: "On vous appelle de Casa",
        body: "On confirme la commande, l’adresse et le jour de livraison. Sans réponse, rien n’est envoyé.",
      },
      {
        title: "Payez quand le colis est dans vos mains",
        body: "24–48 h dans les grandes villes. Échange offert sous 14 jours si la taille ne va pas, ou si le colis arrive incomplet ou abîmé.",
      },
    ],
  },
  closing: {
    title: "Choisissez le confort qui vous manque aujourd’hui.",
    sub: "Livraison offerte, confirmation depuis Casablanca, et le prix de la page est le prix à la porte.",
    cta: "Voir les produits",
    reassurance: "Échange offert sous 14 jours · aucun frais en plus",
  },
};

const EN: Copy = {
  slider: {
    labels: { prev: "Previous", next: "Next", slide: "Slide", region: "Kinédoux offers" },
    gift: {
      eyebrow: "A gift for your parents",
      title: "Give your father a moment of comfort every evening.",
      sub: "Kinédoux Palma: a neck and shoulder massage with gentle warmth, sitting or lying down. Delivered to the door, paid on arrival.",
      alt: "A Moroccan father relaxing at home with Palma on his neck, his daughter beside him",
      ctas: ["Order Palma — {palma}", "More gift ideas"],
    },
    fresh: {
      eyebrow: "New at Kinédoux",
      title: "Comfort from morning to night.",
      sub: "Talona heel protectors for the day, and the Dorma pillow between your knees at night.",
      alt: "A Moroccan woman lying on her side with the Dorma pillow between her knees, blue Talona heel protectors on the nightstand",
      ctas: ["Talona — from {talona}", "Dorma — from {dorma}"],
    },
    drive: {
      eyebrow: "For driving and long hours sitting",
      title: "Your back works with you all day.",
      sub: "Kinédoux Lumba: an air belt for the lower back, pumped up in a few presses while you sit or drive.",
      alt: "A Moroccan driver in his car wearing the Lumba belt",
      ctas: ["Order Lumba — {lumba}", "How it works"],
    },
  },
  hero: {
    kicker: "Kinédoux · a Moroccan brand from Casablanca",
    title: "Everyday comfort for your body, from neck to heel.",
    sub: "Simple products for the back, posture, shoulders, neck, heels and sleep, with a clear guide. We call you from Casa before shipping, and you pay when the parcel is in your hands.",
    cta: "Shop by need",
    quizCta: "Not sure? Answer two questions",
    facts: [
      { value: "8", label: "everyday comfort products" },
      { value: "0 DH", label: "delivery fees" },
      { value: "14 days", label: "free exchange" },
      { value: "7/7", label: "Casa team, 09:00–21:00" },
    ],
  },
  needs: {
    eyebrow: "Shop by need",
    title: "Where do you feel it? Start there.",
    sub: "Each product does one job well. Pick the spot that bothers you most.",
    from: "from",
    shop: "See the product",
    items: {
      "kenidoux-lumba": { need: "Lower back", when: "After driving or long hours sitting" },
      "kenidoux-posta": { need: "Posture", when: "At the computer and on the phone" },
      "kenidoux-calma": { need: "Shoulders and back", when: "Warm relaxation in the evening" },
      "kenidoux-palma": { need: "Neck and shoulders", when: "A massage while you sit or lie down" },
      "kenidoux-talona": { need: "Heels", when: "All day standing or walking" },
      "kenidoux-dorma": { need: "Side sleeping", when: "A pillow between the knees at night" },
      "kenidoux-rosa": { need: "Belly warmth", when: "A wireless heated belt, for your period or the cold" },
      "kenidoux-genua": { need: "Cold knees", when: "Fleece-lined knee warmers for winter" },
    },
  },
  steps: {
    eyebrow: "How ordering works",
    title: "3 steps, no surprises",
    items: [
      {
        title: "Pick it, leave your name and number",
        body: "No account and no bank card. The price on the page is the price you pay.",
      },
      {
        title: "We call you from Casa",
        body: "We confirm the order, address and delivery day. If you don’t answer, nothing ships.",
      },
      {
        title: "Pay when the parcel is in your hands",
        body: "24–48 h in big cities. Free exchange within 14 days if the size is wrong, or it arrives incomplete or damaged.",
      },
    ],
  },
  closing: {
    title: "Pick the comfort you’re missing today.",
    sub: "Free delivery, a confirmation call from Casablanca, and the price on the page is the price at the door.",
    cta: "See the products",
    reassurance: "Free 14-day exchange · no extra fees",
  },
};

export function brandHomeCopy(locale: Locale): Copy {
  return locale === "fr" ? FR : locale === "en" ? EN : AR;
}
