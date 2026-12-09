import { IMAGES } from "./images";

export type ProductSlug =
  | "kenidoux-lumba"
  | "kenidoux-posta"
  | "kenidoux-calma"
  | "kenidoux-palma"
  | "kenidoux-talona"
  | "kenidoux-dorma"
  | "kenidoux-rosa"
  | "kenidoux-genua";

export type Offer = {
  id: string;
  title: string;
  subtitle: string;
  units: number;
  price: number;
  compareAt: number;
  badge: string;
  isDefault?: boolean;
  /** The full kit stays stored on Calma. The product page adds it as the third tile and still submits this offer. */
  showInPicker?: boolean;
  /** Set on the Full Kit offer: product slugs physically included. */
  includes?: ProductSlug[];
  /** Optional 64px-class thumbnail shown on the offer card. */
  thumbSrc?: string;
};

export type MaterialCard = { title: string; latin: string; body: string };

/**
 * Real customer proof for one product.
 * Add these on the product in this file. An empty list renders nothing.
 * image: a file that already exists under /public. videoUrl: a real 9:16 clip.
 */
export type Testimonial = {
  firstName: string;
  city: string;
  product: string;
  text: string;
  image?: string;
  videoUrl?: string;
};

export type GallerySlide = {
  src: string;
  label: string;
  alt?: string;
  /** cover fills the frame. blur shows the whole photo on a blurred copy of the same file. */
  fit?: "cover" | "blur";
  /** object-position. Defaults to center. */
  focus?: string;
};

export type ProductSection = {
  kind: "emotional" | "science" | "materials";
  title: string;
  body: string;
  bullets: string[];
  cards?: MaterialCard[];
  image: string;
};

export type Product = {
  slug: ProductSlug;
  nameAr: string;
  nameEn: string;
  latinSubtitle: string;
  category: string;
  cardHeading: string;
  cardSubheading: string;
  scarcityBadge: string;
  scarcityShort: string;
  stock: number;
  viewers: number;
  price: number;
  compareAt: number;
  crossSellPrice: number;
  crossSellNote: string;
  offers: Offer[];
  bonuses: string[];
  kitTitle: string;
  kitContents: string[];
  heroHook: { title: string; body: string };
  sections: ProductSection[];
  steps: Array<{ title: string; body: string }>;
  /** Optional image shown beside the how-to steps (e.g. illustrated guide). */
  stepsImage?: string;
  stepsImageAlt?: string;
  comparisonOriginal: string[];
  crossSellPitches: Partial<Record<ProductSlug, string>>;
  gallery: GallerySlide[];
  image: string;
  kitImageAlt?: string;
  scienceImageAlt?: string;
  /** Short description used in <meta> and JSON-LD. */
  metaDescription: string;
  /** One line under the name. */
  outcome: string;
  /** Three short chips under the price. */
  chips: string[];
  /**
   * Real reviews only. Leave [] until a real message exists.
   * The product page does not render "شنو قالو الزبناء" while this is empty.
   * Add: { firstName, city, product, text, image?, videoUrl? }
   * Put a real WhatsApp screenshot on `image` (a file that already exists under /public).
   */
  testimonials: Testimonial[];
  /** Short scene at the top of the problem section. */
  painScene: string;
  /** Three lines for "شكون محتاجو؟". */
  whoFor: string[];
  howTitle: string;
  finalTitle: string;
  compareTitle: string;
  /** Market column. Same length as comparisonOriginal. No invented specs. Leave both [] to hide the section. */
  compareMarket: string[];
  photos: {
    problem: string;
    solution: string;
    how: string;
    result?: string;
    heat?: string;
    heatTitle?: string;
    heatBody?: string;
    box: string;
    final?: string;
  };
  /** Alt text for photos.solution. Falls back to the section title. */
  solutionAlt?: string;
  /** Icons for whoFor, in the same order. Falls back to the shared set. */
  whoIcons?: WhoIcon[];
  /** Set to false when the box has no printed guide, so the page does not promise one. */
  hasGuide?: boolean;
  /** Product-specific questions shown first in the FAQ. */
  faqExtra?: { q: string; a: string }[];
  /** Extra safety line added to the honesty box for this product. */
  honestyExtra?: string;
  /** Image for shared links (WhatsApp, Facebook). JPEG, 1200x630. */
  shareImage?: string;
};

export type WhoIcon = "seat" | "screen" | "people";

const ALL: ProductSlug[] = ["kenidoux-lumba", "kenidoux-posta", "kenidoux-calma"];

const COVER_FOCUS: Record<string, string> = {
  "/images/posta/laptop.webp": "30% center",
};

const gallery = (slug: ProductSlug): GallerySlide[] => {
  const img = IMAGES.products[slug];
  return [
    { src: img.main, label: "الصورة الرئيسية", fit: "cover", focus: COVER_FOCUS[img.main] ?? "center" },
    { src: img.mechanism, label: "كيفاش كتخدم", fit: "blur" },
    { src: img.lifestyle, label: "طريقة الاستعمال", fit: "cover", focus: COVER_FOCUS[img.lifestyle] ?? "center" },
    { src: img.kit, label: "محتويات العلبة", fit: "blur" },
  ];
};

const lumba: Product = {
  slug: "kenidoux-lumba",
  nameAr: "كينيدو لومبا",
  nameEn: "Kinédoux Lumba™",
  latinSubtitle: "Kinédoux Lumba™ — Ceinture de soutien lombaire à air",
  category: "راحة أسفل الظهر",
  cardHeading: "كينيدو لومبا — حزام أسفل الظهر",
  cardSubheading:
    "دعم وتمدد خفيف بعد السياقة، الجلسة الطويلة أو الوقوف. تنتفخ الأعمدة الهوائية بضغطات بسيطة، وأنت جالس أو سايق.",
  outcome: "ظهر مرتاح بعد السياقة والجلسة الطويلة",
  chips: ["جالس أو سايق", "5 ضغطات", "70–130 سم"],
  testimonials: [],
  painScene:
    "سوايع فالكرسي ولا فالطوموبيل، وملي كتنوض كتحس بأسفل الظهر تقيل. ماشي غير نتا، هادي حالة بزاف ديال الناس اللي خدامين جالسين.",
  whoFor: ["السائقين والخدامين جالسين", "اللي كيشقاو بالنهار", "الواليدين: ساهل يستعملوه"],
  howTitle: "3 خطوات بسيطة، 10 دقايق فالنهار",
  finalTitle: "ظهرك خدام معاك. عطيه دعم واضح اليوم.",
  compareTitle: "علاش تختار كينيدو عوض حزام السوق العادي؟",
  compareMarket: [
    "خامة رقيقة كترتخا وكضيّع الهواء",
    "بدون دليل بالدارجة وبدون متابعة",
    "بدون ضمان واضح",
    "مقاس واحد ومزعج",
    "إعلان عام بلا مواكبة بعد الطلب",
  ],
  photos: {
    problem: "/images/lumba/drive-2.webp",
    solution: "/images/lumba/columns-closeup.webp",
    how: "/images/lumba/guide-booklet.webp",
    result: "/images/lumba/before-after.webp",
    box: "/images/lumba/kit-mint.webp",
    final: "/images/lumba/woman-salon.webp",
  },
  scarcityBadge: "توصيل مجاني بعد التأكيد · الخلاص نقداً عند الباب",
  scarcityShort: "توصيل فابور",
  stock: 24,
  viewers: 0,
  price: 499,
  compareAt: 499,
  crossSellPrice: 379,
  crossSellNote: "بدل 499 د.م",
  offers: [
    {
      id: "lumba-1",
      title: "حزام واحد",
      subtitle: "لومبا + المضخة + وصلة التوسيع + دليل الروتين + التوصيل المجاني",
      units: 1,
      price: 499,
      compareAt: 499,
      badge: "توصيل مجاني",
      isDefault: true,
    },
    {
      id: "lumba-2",
      title: "حزامين — ليك وهديّة للوالدين",
      subtitle: "واحد ليك وواحد للواليد أو الواليدة. التاني بـ 350 د.م بدل 499، ونفس الكولية.",
      units: 2,
      price: 849,
      compareAt: 998,
      badge: "هدية للدار",
      thumbSrc: "/images/lumba/woman-salon-thumb.webp",
    },
  ],
  bonuses: [
    "مضخة هوائية يدوية بصمام أمان",
    "وصلة توسيع للمقاسات من 70 إلى 130 سم",
    "دليل كينيدو المصور بالدارجة والفرنسية لروتين 10 دقائق",
    "توصيل مجاني حتى لباب الدار + الخلاص عند الاستلام",
  ],
  kitTitle: "شنو كيجي فالكولية ديالك؟",
  kitContents: [
    "حزام كينيدو لومبا الهوائي",
    "مضخة هوائية يدوية بصمام أمان",
    "وصلة توسيع للمقاسات من 70 إلى 130 سم",
    "دليل كينيدو المصور بالدارجة والفرنسية",
    "توصيل سريع ومجاني حتى لباب الدار",
  ],
  heroHook: {
    title: "الجلسة الطويلة والسياقة كيثقّلو على أسفل الظهر. الدعم كيكون بسيط.",
    body: "كينيدو لومبا حزام كيلتف على الخصر وينتافخ بضغطات قليلة. كيعطيك دعم وتمدد خفيف وأنت جالس، سايق أو خدام — بلا إلكترونيك وبلا تعقيد.",
  },
  sections: [
    {
      kind: "emotional",
      title: "كتوصل للدار وظهرك عيان؟",
      body: "ملي أسفل الظهر كيكون تقيل، الوقوف من الكرسي، الركوع، وحتى النعاس كيبانو أصعب. لومبا كينتافخ عمودياً بـ 5 ضغطات باش يعطي مساحة مريحة ودعم ثابت، بلا ما يعيق الحركة.",
      bullets: [
        "ينتافخ بـ 5 ضغطات بسيطة بالمضخة",
        "مريح فالوقوف، فالركوع وفالنعاس",
        "ما كيعوّقش الحركة فالسيارة ولا فالمكتب",
      ],
      image: IMAGES.products["kenidoux-lumba"].sections[0],
    },
    {
      kind: "science",
      title: "ظهرك مسنود من الداخل، بلا ما تزيّر كرشك",
      body: "الأحزمة العادية كتضغط على البطن. لومبا كيعتمد على أعمدة هوائية كتمتد للفوق ملي كتنفخ، وكتخفّف الثقل على أسفل الظهر وتعطي إحساس بالدعم وأنت لابسو.",
      bullets: [
        "أعمدة هوائية عمودية كتعطي تمدد لطيف",
        "نفخ تدريجي: وقف ملي تحسين بالراحة، ماشي بالقساوة",
        "وصلة قياس باش يناسب أغلب الخصوات",
      ],
      image: IMAGES.products["kenidoux-lumba"].sections[1],
    },
    {
      kind: "materials",
      title: "ما كيرتخاش بعد ساعة بحال حزام السوق",
      body: "كل طبقة عندها سبب: ثبات النفخ، تهوية على البشرة، وتحكم ساهل فالتفريغ.",
      bullets: [],
      cards: [
        {
          title: "طبقة TPU عالية الكثافة",
          latin: "TPU Haute Densité",
          body: "تحافظ على الهواء بدون ارتخاء سريع، باش الجلسة تبقى مريحة للنهاية.",
        },
        {
          title: "بطانة شبكية للتنفس",
          latin: "Mesh Respirant",
          body: "لطيفة على البشرة ومناسبة لجو المغرب، تحت الحوايج بلا عرق زايد.",
        },
        {
          title: "صمام ومضخة سريعة",
          latin: "Valve & Pompe",
          body: "نفخ دقيق، وتفريغ الهواء فثانية بضغطة واحدة.",
        },
      ],
      image: IMAGES.products["kenidoux-lumba"].sections[2],
    },
  ],
  steps: [
    { title: "ثبّت الحزام", body: "لف لومبا حول خصرك (فوق الحوايج أو تحتهم) وثبّتو على مقاس مريح." },
    { title: "5 ضغطات بالمضخة", body: "نفخ الأعمدة حتى تحس بتمدد عمودي لطيف. وقف قبل ما يولي قاصح." },
    { title: "ارتاح 10–15 دقيقة", body: "بدا قصير فالأيام الأولى، ومن بعد فرّغ الهواء بضغطة على الصمام." },
  ],
  stepsImage: "/images/lumba/guide-booklet.webp",
  stepsImageAlt: "دليل كينيدو المصور بالدارجة — 3 خطوات",
  scienceImageAlt: "الأعمدة الهوائية العمودية ديال كينيدو لومبا من قريب",
  kitImageAlt: "محتويات العلبة: الحزام، المضخة، وصلة التوسيع، والدليل",
  comparisonOriginal: [
    "خامة متينة تحافظ على الهواء",
    "دليل استعمال بالدارجة والفرنسية",
    "تبديل فابور فـ 14 يوم",
    "وصلة توسيع من 70 إلى 130 سم",
    "مواكبة من الدار البيضاء",
  ],
  crossSellPitches: {
    "kenidoux-posta": "أضف الحزام الهوائي لأسفل الظهر بنفس الكولية",
    "kenidoux-calma": "أضف حزام أسفل الظهر مع نفس الكولية",
    "kenidoux-palma": "أضف حزام أسفل الظهر مع نفس الكولية",
  },
  gallery: [
    { src: "/images/lumba/hero.webp", label: "الحزام", alt: "حزام كينيدو لومبا الهوائي والمضخة ديالو", fit: "cover" },
    {
      src: "/images/lumba/man-shop-square.webp",
      label: "الصورة الرئيسية",
      alt: "مول الحانوت لابس حزام كينيدو لومبا وماسك المضخة",
      fit: "cover",
      focus: "center",
    },
    {
      src: "/images/lumba/before-after.webp",
      label: "قبل وبعد",
      alt: "كينيدو لومبا قبل وبعد النفخ — الأعمدة الهوائية كتطلع للفوق",
      fit: "blur",
    },
    {
      src: "/images/lumba/woman-salon.webp",
      label: "فالصالون",
      alt: "سيدة مغربية لابسة حزام كينيدو لومبا فالصالون",
      fit: "cover",
      focus: "center",
    },
    {
      src: "/images/lumba/drive-2.webp",
      label: "فالطيوموبيل",
      alt: "سائق مغربي لابس حزام كينيدو لومبا فالطوموبيل",
      fit: "cover",
      focus: "center",
    },
    {
      src: "/images/lumba/kit-mint.webp",
      label: "محتويات العلبة",
      alt: "محتويات العلبة: الحزام، المضخة، وصلة التوسيع، والدليل",
      fit: "blur",
    },
    {
      src: "/images/lumba/guide-booklet.webp",
      label: "الدليل",
      alt: "دليل كينيدو المصور بالدارجة — 3 خطوات",
      fit: "blur",
    },
  ],
  image: "/images/lumba/hero.webp",
  metaDescription:
    "كينيدو لومبا — الحزام الهوائي لراحة أسفل الظهر. توصيل مجاني، تأكيد من الدار البيضاء، والخلاص نقداً عند الباب.",
};

const posta: Product = {
  slug: "kenidoux-posta",
  nameAr: "كينيدو بوسطا",
  nameEn: "Kinédoux Posta™",
  latinSubtitle: "Kinédoux Posta™ — Rappel de posture et coussin de nuque",
  category: "وقفة خفيفة وراحة الرقبة",
  cardHeading: "كينيدو بوسطا — وقفة ووسادة رقبة",
  cardSubheading:
    "منبّه اهتزاز لطيف بالنهار + وسادة تمدد للرقبة بالعشية. وقف بثقة، بلا أحزمة قاصحة تحت الإبط.",
  outcome: "وقفة خفيفة بالنهار، وراحة للرقبة بالعشية",
  chips: ["اهتزاز صامت", "وسادة رقبة", "بلا بلوتوث"],
  testimonials: [],
  painScene: "النهار كامل قدام الشاشة، والرقبة والكتاف كيتقلو بلا ما تحس. فالعشية كيبان التعب.",
  whoFor: ["خدامين قدام البيسي", "الطلبة", "اللي كيبغيو وقفة واثقة بلا حزام قاصح"],
  howTitle: "بالنهار كيفكّرك، بالليل الوسادة كترخّي الرقبة",
  finalTitle: "وقف بوقفة مريحة، أنيقة وما كاتبانش تحت الحوايج",
  compareTitle: "علاش تختار بوسطا عوض حزام قاصح؟",
  compareMarket: [
    "أحزمة قاصحة تحت الإبط",
    "بدون دليل بالدارجة وبدون متابعة",
    "بدون ضمان واضح",
    "بدون متابعة من بعد الطلب",
    "إعلان عام بلا مواكبة بعد الطلب",
  ],
  photos: {
    problem: "/images/posta/laptop.webp",
    solution: "/images/posta/button.webp",
    // button.webp is also the old how photo. how.webp is the other existing file so the two sections are not the same picture.
    how: "/images/posta/how.webp",
    box: "/images/posta/kit.webp",
    final: "/images/posta/office.webp",
  },
  scarcityBadge: "الباقة كاملة: المنبّه + وسادة الرقبة + برنامج 14 يوم",
  scarcityShort: "باقة كاملة",
  stock: 24,
  viewers: 0,
  price: 379,
  compareAt: 379,
  crossSellPrice: 249,
  crossSellNote: "بدل 379 د.م",
  offers: [
    {
      id: "posta-1",
      title: "باقة بوسطا واحدة",
      subtitle: "المنبّه الذكي + وسادة الرقبة + برنامج 14 يوم + توصيل مجاني",
      units: 1,
      price: 379,
      compareAt: 379,
      badge: "توصيل مجاني",
      isDefault: true,
    },
    {
      id: "posta-2",
      title: "باقتين — ليك ولشريكك",
      subtitle: "للزوجين، أو ليك وولدك مع القراية. التانية بـ 270 د.م بدل 379، فنفس الكولية.",
      units: 2,
      price: 649,
      compareAt: 758,
      badge: "هدية للدار",
    },
  ],
  bonuses: [
    "حزام ذكي بمستشعر زاوية واهتزاز صامت",
    "وسادة منحنية لتمديد واسترخاء الرقبة",
    "برنامج 14 يوماً مطبوع بالدارجة والفرنسية",
    "كابل شحن USB-C — شحنة تدوم أياماً",
  ],
  kitTitle: "شنو كيجي فالكولية ديالك؟",
  kitContents: [
    "حزام كينيدو الذكي بمستشعر الزاوية والاهتزاز الصامت",
    "وسادة كينيدو المنحنية لراحة الرقبة",
    "برنامج 14 يوماً بالدارجة والفرنسية",
    "كابل شحن USB-C",
    "توصيل سريع ومجاني حتى لباب الدار",
  ],
  heroHook: {
    title: "الساعات قدام التيليفون والبيسي كتحني الكتاف. الحل ماشي التزيار.",
    body: "بوسطا خفيفة: بالنهار كتفكّرك باهتزاز لطيف ملي كتحني، وبالليل وسادة الرقبة لـ 10 دقائق بعد نهار طويل قدام الشاشة.",
  },
  sections: [
    {
      kind: "emotional",
      title: "كتلقا راسك محني قدام البيسي ولا التيليفون؟",
      body: "الوقفة المسرحة كتبدل الراحة قدام البيسي، وحتى الحضور فالدار وفالتصاور. عوض الأحزمة القاصحة، بوسطا خفيفة وما كتجرحش تحت الإبط.",
      bullets: [
        "خفيفة وما كاتبانش تحت الحوايج",
        "بلا أحزمة قاصحة تحت الإبط",
        "مناسبة للخدمة، القراية والتصوير",
      ],
      image: IMAGES.products["kenidoux-posta"].sections[0],
    },
    {
      kind: "science",
      title: "اهتزاز خفيف كيفكّرك تقاد، بلا تطبيق وبلا بلوتوث",
      body: "المستشعر كيرصد الانحناء وكيعطي اهتزاز صامت باش توقف راسك. بالعشية، الوسادة المنحنية كتعطي للرقبة قوس مريح بعد نهار الشاشات.",
      bullets: [
        "اهتزاز خفيف ملي كتحني أكثر من اللازم",
        "برنامج 14 يوم مطبوع، خطوة بخطوة",
        "وسادة منحنية بنقاط ضغط مريحة للرقبة",
      ],
      image: IMAGES.products["kenidoux-posta"].sections[1],
    },
    {
      kind: "materials",
      title: "بساطة وأمان يومي: بلا بلوتوث وبلا تطبيق",
      body: "لمسة زر واحدة، بطارية تدوم أياماً، وأحزمة ناعمة قابلة للتعديل.",
      bullets: [],
      cards: [
        {
          title: "مستشعر زاوية دقيق",
          latin: "Capteur d’Angle",
          body: "بدون بلوتوث وبدون موجات. يشتغل بلمسة زر، والبطارية كتطول.",
        },
        {
          title: "أحزمة ناعمة قابلة للتعديل",
          latin: "Sangles Souples",
          body: "مرنة ولطيفة على الكتفين، تناسب أغلب القامات.",
        },
        {
          title: "فوم مريح لوسادة الرقبة",
          latin: "Mousse Haute Résilience",
          body: "كثافة مدروسة تعطي قوس تمدد لطيف، بلا قساوة.",
        },
      ],
      image: IMAGES.products["kenidoux-posta"].sections[2],
    },
  ],
  steps: [
    { title: "فعّل المستشعر", body: "ركّب الحزام على الكتفين وشغّل المستشعر بلمسة زر (بلا تطبيق)." },
    { title: "تلقى تنبيه لطيف", body: "ملي كتحني، كيجيك اهتزاز صامت كيفكّرك توقف راسك." },
    { title: "10 دقايق عشية", body: "ارتاح على الوسادة المنحنية 10 دقائق باش ترتاح الرقبة والكتاف." },
  ],
  comparisonOriginal: [
    "مستشعر ذكي بلا بلوتوث وبلا تطبيق",
    "برنامج 14 يوماً بالدارجة والفرنسية",
    "تبديل فابور فـ 14 يوم",
    "وسادة رقبة منحنية ضمن الباقة",
    "مواكبة من الدار البيضاء",
  ],
  crossSellPitches: {
    "kenidoux-lumba": "كمّل براحة الرقبة ومصحح الوقفة الخفيف",
    "kenidoux-calma": "أضف باقة الوقفة ووسادة الرقبة لنفس الكولية",
    "kenidoux-palma": "أضف باقة الوقفة ووسادة الرقبة لنفس الكولية",
  },
  gallery: [
    { src: "/images/posta/hero.webp", label: "الصورة الرئيسية", fit: "cover" },
    ...gallery("kenidoux-posta").slice(1),
  ],
  image: "/images/posta/hero.webp",
  metaDescription:
    "كينيدو بوسطا — منبّه وقفة لطيف + وسادة الرقبة. توصيل مجاني لجميع مدن المغرب والخلاص عند الاستلام.",
};

const calma: Product = {
  slug: "kenidoux-calma",
  nameAr: "كينيدو كالما",
  nameEn: "Kinédoux Calma™",
  latinSubtitle: "Kinédoux Calma™ — Coupes chaudes pour les épaules",
  category: "طقس الاسترخاء المسائي",
  cardHeading: "كينيدو كالما — كاسات دافئة بلا جرح",
  cardSubheading:
    "النسخة العصرية ديال الكاسات: دفء مريح وشفط ناعم لكتافك وظهرك فـ 15 دقيقة، بلا نار وبلا فوضى.",
  outcome: "دفء وشفط ناعم للكتاف قبل النعاس",
  chips: ["بلا نار", "15 دقيقة", "زر تحرير"],
  testimonials: [],
  painScene: "الشقا والولاد والخدمة كيخليو الكتاف والظهر مشدودين. والحجامة التقليدية فيها الفوضى والخوف من الجرح.",
  whoFor: ["الأمهات بعد نهار طويل", "اللي كيحبو الحجامة بلا جرح", "قبل النعاس للاسترخاء"],
  howTitle: "15 دقيقة قبل النعاس",
  finalTitle: "بلا جرح، بلا نار وبلا فوضى.",
  compareTitle: "علاش تختار كالما بلا نار وبلا جرح؟",
  compareMarket: [
    "الحجامة التقليدية فيها نار وجرح",
    "بدون دليل بالدارجة وبدون متابعة",
    "بدون ضمان واضح",
    "كأس ثابت بلا زر تحرير",
    "إعلان عام بلا مواكبة بعد الطلب",
  ],
  photos: {
    problem: "/images/calma/knee.webp",
    solution: "/images/calma/studio.webp",
    how: "/images/calma/buttons.webp",
    box: "/images/calma/kit.webp",
  },
  scarcityBadge: "كتزاد مع لومبا فنفس الكولية، بلا توصيل زايد",
  scarcityShort: "بلا جرح",
  stock: 24,
  viewers: 0,
  price: 349,
  compareAt: 349,
  crossSellPrice: 199,
  crossSellNote: "بدل 349 د.م",
  offers: [
    {
      id: "calma-1",
      title: "جهاز كالما واحد",
      subtitle: "الجهاز + حقيبة الحفظ + كابل USB-C + التوصيل المجاني",
      units: 1,
      price: 349,
      compareAt: 349,
      badge: "توصيل مجاني",
      isDefault: true,
    },
    {
      id: "calma-2",
      title: "جهازين — للكتفين أو هدية",
      subtitle: "واحد ليك وواحد للوالدين. التاني بـ 250 د.م بدل 349، فنفس الكولية.",
      units: 2,
      price: 599,
      compareAt: 698,
      badge: "هدية للدار",
    },
    {
      id: "calma-3",
      title: "الباقة الكاملة (لومبا + بوسطا + كالما)",
      subtitle: "ظهر، وقفة واسترخاء فكولية واحدة — أوفر من الشراء فرادى.",
      units: 3,
      price: 890,
      compareAt: 1227,
      badge: "الباقة المتكاملة",
      showInPicker: false,
      includes: ALL,
    },
  ],
  bonuses: [
    "جهاز الكاسات الذكي بحرارة مهدئة وحلقة ضوء دافئ",
    "حقيبة حفظ أنيقة للسفر والتخزين",
    "كابل شحن USB-C",
    "دليل كينيدو بالدارجة والفرنسية + توصيل مجاني",
  ],
  kitTitle: "شنو كيجي فالكولية ديالك؟",
  kitContents: [
    "جهاز كينيدو كالما الذكي",
    "حقيبة الحفظ الأنيقة",
    "كابل شحن USB-C",
    "دليل كينيدو المصور بالدارجة والفرنسية",
    "توصيل سريع ومجاني حتى لباب الدار",
  ],
  heroHook: {
    title: "عيا الكتاف والظهر ديال النهار… ذوّبو فـ 15 دقيقة دافئة فالدار.",
    body: "المغاربة كيعرفو راحة الكاسات. كالما هي النسخة العصرية: بلا جرح، بلا نار وبلا فوضى. دفء يرخي العضلات، وشفط إيقاعي ناعم قبل النعاس.",
  },
  sections: [
    {
      kind: "emotional",
      title: "الكتاف مشدودين فالعشية وما كتقدرش ترتاح؟",
      body: "من بعد الخدمة، الرياضة، أو غير باش تدلّل الوالدين بجلسة دافئة فالدار. كالما كتشغل بضغطة زر، بتوقيت أوتوماتيكي وزر فك الضغط فأي لحظة.",
      bullets: [
        "توقيت أوتوماتيكي (حتى 20 دقيقة)",
        "زر فك الضغط الفوري بلمسة واحدة",
        "هدية راحة واضحة للواليد والواليدة",
      ],
      image: IMAGES.products["kenidoux-calma"].sections[0],
    },
    {
      kind: "science",
      title: "الحجامة بنسخة عصرية: دفء وشفط ناعم، بلا نار وبلا جرح",
      body: "عوض كأس ثابت كيحبس الجلد، كالما كتدير شدّ وإرخاء لطيف مع مستويات قوة وحرارة تقدر تضبطهم. الضوء الدافئ كيزيد إحساس الاسترخاء على الكتاف والظهر.",
      bullets: [
        "6 مستويات للقوة و6 للحرارة المهدئة",
        "تنفس إيقاعي: شدّ وإرخاء ناعم",
        "حلقة ضوء دافئ حول الكأس",
      ],
      image: IMAGES.products["kenidoux-calma"].sections[1],
    },
    {
      kind: "materials",
      title: "تصميم نظيف، آمن وسهل على كل أفراد الدار",
      body: "حواف ناعمة، حرارة مضبوطة، وتحرير فوري للضغط قبل ما تشيل الجهاز.",
      bullets: [],
      cards: [
        {
          title: "كأس بولي كربونات شفاف",
          latin: "Coupelle PC",
          body: "حواف منحنية تنزلق بسلاسة على الكتفين، الظهر والساقين.",
        },
        {
          title: "شريحة تحكم حراري",
          latin: "Régulation Thermique",
          body: "تحافظ على دفء ثابت ومريح، بلا حرارة مفرطة.",
        },
        {
          title: "زر تحرير الضغط",
          latin: "Libération Immédiate",
          body: "بضغطة واحدة يتوقف الشفط بنعومة قبل إزالة الكأس.",
        },
      ],
      image: IMAGES.products["kenidoux-calma"].sections[2],
    },
  ],
  steps: [
    { title: "ثبّت وحدّد", body: "حط الكأس على الكتف أو الظهر واختار مستوى الحرارة والقوة اللي مريحك." },
    { title: "ضغطة زر وارتاح", body: "كيبدا الشفط الإيقاعي الدافئ، وكيوقف تلقائياً بعد المدة المحددة." },
    { title: "فك الضغط بلمسة", body: "بضغطة على زر التحرير يوقف الشفط، ومن بعد شيل الجهاز على مهل." },
  ],
  comparisonOriginal: [
    "كأس متين بحواف ناعمة",
    "حرارة مهدئة مضبوطة بشريحة ذكية",
    "تبديل فابور فـ 14 يوم",
    "زر تحرير الضغط الفوري",
    "مواكبة من الدار البيضاء",
  ],
  crossSellPitches: {
    "kenidoux-lumba": "أضف كاسات المساء لراحة الكتاف، فنفس الكولية",
    "kenidoux-posta": "أضف كالما لتدليك الرقبة والكتفين بعد نهار الشاشة",
    "kenidoux-palma": "أضف كاسات المساء لراحة الكتاف، فنفس الكولية",
  },
  gallery: [
    { src: "/images/calma/hero.webp", label: "الصورة الرئيسية", fit: "cover" },
    ...gallery("kenidoux-calma").slice(1),
  ],
  image: "/images/calma/hero.webp",
  metaDescription:
    "كينيدو كالما — كاسات حرارية ذكية للاسترخاء المسائي، بلا جرح وبلا نار. توصيل مجاني والخلاص عند الاستلام.",
};

const palma: Product = {
  slug: "kenidoux-palma",
  nameAr: "كينيدو بالما",
  nameEn: "Kinédoux Palma™",
  latinSubtitle: "Kinédoux Palma™ — Massage nuque et épaules",
  category: "راحة الرقبة والكتاف",
  cardHeading: "كينيدو بالما — تدليك الرقبة والكتاف",
  cardSubheading:
    "كيتبت بالحزام على الرقبة. يدين كيعجنو الكتاف، ودفء على الوجه الداخلي، وأنت جالس أو راقد.",
  outcome: "تدليك للرقبة والكتاف وأنت جالس أو راقد",
  chips: ["حزام ثابت", "يدين", "دفء"],
  testimonials: [],
  painScene: "الراس محني على التيليفون، والكتاف تقال من الجلسة. كتبغي غير شي يدين يعجنو ليك الرقبة.",
  whoFor: ["خدامين قدام الشاشة", "الواليدين", "اللي كيرتاحو جالسين ولا راقدين"],
  whoIcons: ["screen", "people", "seat"],
  hasGuide: false,
  shareImage: "/images/palma/share-1200x630.jpg",
  howTitle: "حطّو، شدّ الحزام، وارتاح جالس ولا راقد",
  finalTitle: "جالس أو راقد. الحزام كيثبت الجهاز.",
  compareTitle: "علاش تختار كينيدو بالما؟",
  compareMarket: [],
  photos: {
    problem: "/images/palma/sofa.webp",
    solution: "/images/palma/neck.webp",
    how: "/images/palma/rest.webp",
    heat: "/images/palma/heat.webp",
    heatTitle: "دفء على الوجه اللي كيلمس الكتف",
    heatBody: "الوجه الداخلي فيه دفء باين.",
    box: "/images/palma/nodes.webp",
  },
  scarcityBadge: "توصيل مجاني بعد التأكيد · الخلاص نقداً عند الباب",
  scarcityShort: "توصيل فابور",
  stock: 18,
  viewers: 0,
  price: 287,
  compareAt: 287,
  crossSellPrice: 199,
  crossSellNote: "بدل 287 د.م",
  offers: [
    {
      id: "palma-1",
      title: "جهاز واحد",
      subtitle: "كينيدو بالما + التوصيل المجاني",
      units: 1,
      price: 287,
      compareAt: 287,
      badge: "توصيل مجاني",
      isDefault: true,
    },
    {
      id: "palma-2",
      title: "جهازين — ليك وللدار",
      subtitle: "واحد ليك وواحد للدار. التاني بـ 212 د.م بدل 287، فنفس الكولية.",
      units: 2,
      price: 499,
      compareAt: 574,
      badge: "هدية للدار",
    },
  ],
  bonuses: [
    "يدين كيعجنو الرقبة والكتاف",
    "حزام كيثبت الجهاز وأنت جالس أو راقد",
    "دفء على الوجه اللي كيلمس الكتف",
    "توصيل مجاني حتى لباب الدار",
  ],
  kitTitle: "شنو كيجي فالكولية ديالك؟",
  kitContents: ["جهاز كينيدو بالما", "الحزام", "توصيل مجاني حتى لباب الدار"],
  heroHook: {
    title: "الرقبة والكتاف من بعد النهار كتحتاج دقايق في الدار.",
    body: "كينيدو بالما كيتبت بالحزام. يدين كيعجنو الرقبة والكتاف، وفيها دفء باين على الوجه الداخلي، وأنت جالس أو راقد.",
  },
  sections: [
    {
      kind: "emotional",
      title: "من بعد نهار طويل، خود وقت للراحة",
      body: "ثبت الحزام وخلي اليدين يخدموا على الرقبة والكتاف. وقّف ملي ترتاح.",
      bullets: ["حزام كيثبت الجهاز", "يدين كيعجنو الرقبة والكتاف", "جالس في الصالون أو راقد"],
      image: IMAGES.products["kenidoux-palma"].sections[0],
    },
    {
      kind: "science",
      title: "يدين كيعجنو الرقبة والكتاف، ودفء خفيف",
      body: "اليدين كيعجنو الرقبة والكتاف، والحزام كيثبت الجهاز. الدفء باين على الوجه اللي كيلمس الكتف.",
      bullets: ["يدين كيعجنو الرقبة والكتاف", "دفء على الوجه الداخلي", "حزام باش يبقى الجهاز ثابت"],
      image: IMAGES.products["kenidoux-palma"].sections[1],
    },
    {
      kind: "materials",
      title: "قماش، يدين، وحزام",
      body: "اللي كتشوفو: غطاء قماش، يدين لينة كيعجنو، وحزام كيثبت الجهاز على الرقبة.",
      bullets: [],
      cards: [
        {
          title: "غطاء قماش",
          latin: "Tissu",
          body: "الجسم اللي كيبان على الكتف.",
        },
        {
          title: "يدين لينة",
          latin: "Mains de massage",
          body: "كيعجنو الرقبة والكتاف.",
        },
        {
          title: "حزام ودفء",
          latin: "Sangle et chaleur",
          body: "الحزام كيثبت الجهاز. الوجه الداخلي فيه دفء باين.",
        },
      ],
      image: IMAGES.products["kenidoux-palma"].sections[2],
    },
  ],
  steps: [
    { title: "ثبت الحزام", body: "حط بالما على الرقبة وشد الحزام باش يبقى ثابت." },
    { title: "خلي اليدين يخدموا", body: "كيعجنو الرقبة والكتاف. الدفء كيكون على الوجه اللي كيلمس الكتف." },
    { title: "وقّف ملي ترتاح", body: "جالس أو راقد. إلا حسيتي بشي حاجة ماشي مريحة، حبس." },
  ],
  stepsImage: "/images/palma/rest.webp",
  stepsImageAlt: "كينيدو بالما مثبت بالحزام على الرقبة، والشخص مرتاح",
  scienceImageAlt: "كينيدو بالما على الرقبة: يد التدليك، الحزام والجهاز كامل",
  solutionAlt: "كينيدو بالما على الرقبة: يد التدليك، الحزام والجهاز كامل",
  kitImageAlt: "يدين كينيدو بالما، الغطاء القماش، والحزام",
  comparisonOriginal: [],
  crossSellPitches: {
    "kenidoux-lumba": "أضف تدليك الرقبة والكتاف مع نفس الكولية",
    "kenidoux-posta": "أضف تدليك الرقبة والكتاف مع نفس الكولية",
    "kenidoux-calma": "أضف تدليك الرقبة والكتاف مع نفس الكولية",
  },
  gallery: [
    { src: "/images/palma/hero.webp", label: "الجهاز", alt: "جهاز كينيدو بالما الأخضر بالحزام ديالو", fit: "cover" },
    {
      src: "/images/palma/neck-hero.webp",
      label: "على الرقبة",
      alt: "كينيدو بالما مثبت بالحزام على الرقبة والكتف",
      fit: "blur",
    },
    {
      src: "/images/palma/sofa.webp",
      label: "فالدار",
      alt: "امرأة جالسة وبالما على رقبتها",
      fit: "cover",
      focus: "center",
    },
    {
      src: "/images/palma/rest.webp",
      label: "وأنت مرتاح",
      alt: "كينيدو بالما على الرقبة وهي راقدة",
      fit: "cover",
      focus: "center",
    },
    {
      src: "/images/palma/nodes.webp",
      label: "اليدين",
      alt: "يدين التدليك، الغطاء القماش، والحزام",
      fit: "blur",
    },
    {
      src: "/images/palma/heat.webp",
      label: "الدفء",
      alt: "الوجه الداخلي ديال كينيدو بالما وفيه دفء على الكتف",
      fit: "blur",
    },
  ],
  image: "/images/palma/hero.webp",
  metaDescription:
    "كينيدو بالما — تدليك الرقبة والكتاف بحزام ويدين ودفء. توصيل مجاني، والخلاص نقداً عند الباب.",
};

/**
 * Test product (Dec 2026): neoprene heel wraps with a dotted silicone gel pad and a velcro strap, sold as a pair. Not stocked yet.
 * The photos are AI images made from the supplier photo. Replace them with real photos once stock arrives.
 * Comfort wording only. No pain, heel spur, "pain prevention" or medical claims (the supplier's box makes some: never copy them).
 * TODO before ads: confirm sizes, whether it fits inside shoes, washing and colours with the supplier.
 */
const talona: Product = {
  slug: "kenidoux-talona",
  nameAr: "كينيدو طالونا",
  nameEn: "Kinédoux Talona™",
  latinSubtitle: "Kinédoux Talona™ — Protège-talons en gel de silicone",
  category: "راحة الكعب",
  cardHeading: "كينيدو طالونا — حامي الكعب بالسيليكون",
  cardSubheading: "غلاف طري كيتلبس على الكعب، فيه وسادة سيليكون من الداخل وشريط سكراتش كيتسد على قد الرجل. كل خطوة كتولي أخف على الكعب.",
  outcome: "كعب مرتاح فالوقفة والمشي طول النهار",
  chips: ["وسادة سيليكون", "شريط سكراتش", "زوج كامل"],
  testimonials: [],
  painScene: "نهار كامل واقف فالخدمة ولا فالكوزينة. فالعشية كتحس بالكعب ثقيل مع كل خطوة، وباقي الطريق للدار.",
  whoFor: ["اللي خدامين واقفين طول النهار", "اللي كيمشيو بزاف", "هدية للواليدين"],
  whoIcons: ["people", "people", "people"],
  hasGuide: false,
  howTitle: "لبسو على الكعب، وسد السكراتش",
  finalTitle: "خطوة أخف على الكعب، طول النهار.",
  compareTitle: "علاش تختار كينيدو طالونا؟",
  compareMarket: [
    "صباط جديد غالي، وخاصك تخلي الصباط اللي متعود عليه",
    "سوماي رقيقة كتزلق داخل الصباط",
    "شراء بلا تأكيد بالتيليفون وبلا تبديل",
  ],
  photos: {
    problem: "/images/talona/standing.webp",
    solution: "/images/talona/press-v2.webp",
    how: "/images/talona/strap.webp",
    box: "/images/talona/hero-v2.webp",
  },
  scarcityBadge: "توصيل مجاني بعد التأكيد · الخلاص نقداً عند الباب",
  scarcityShort: "توصيل فابور",
  stock: 0,
  viewers: 0,
  price: 129,
  compareAt: 129,
  crossSellPrice: 129,
  crossSellNote: "",
  offers: [
    {
      id: "talona-1",
      title: "زوج واحد",
      subtitle: "زوج طالونا (يمين وشمال) + التوصيل المجاني",
      units: 1,
      price: 129,
      compareAt: 129,
      badge: "توصيل مجاني",
    },
    {
      id: "talona-2",
      title: "جوج أزواج — ليك وللدار",
      subtitle: "زوج ليك وزوج لشي حد فالدار. التاني بـ 69 د.م بدل 129، فنفس الكولية.",
      units: 2,
      price: 198,
      compareAt: 258,
      badge: "هدية للدار",
      isDefault: true,
    },
  ],
  bonuses: [
    "وسادة سيليكون بالحبيبات تحت الكعب",
    "قماش طري كيتمد وكيلم الكعب",
    "شريط سكراتش كيتسد على قد الرجل",
    "توصيل مجاني حتى لباب الدار",
  ],
  kitTitle: "شنو كيجي فالكولية ديالك؟",
  kitContents: ["جوج طالونا (يمين وشمال) فكل زوج طلبتي", "توصيل مجاني حتى لباب الدار"],
  heroHook: {
    title: "نهار كامل واقف؟ الكعب ديالك كيستاهل شوية ديال الليونة.",
    body: "كينيدو طالونا: غلاف طري كيتلبس على الكعب، فيه وسادة سيليكون تحت الكعب، وشريط سكراتش باش يبقى فبلاصتو.",
  },
  sections: [
    {
      kind: "emotional",
      title: "الخدمة واقف، والكعب هو اللي كيخلص",
      body: "فالحانوت، فالكوزينة، فالمدرسة ولا فالطريق: الكعب كيهز الوزن ديالك نهار كامل. طالونا كتزيد طبقة طرية من السيليكون تحت الكعب.",
      bullets: ["كيتلبس على الكعب نيشان", "طري تحت الكعب", "فالدار ولا فالخدمة"],
      image: "/images/talona/standing.webp",
    },
    {
      kind: "science",
      title: "سيليكون طري كيتعصر تحت الكعب",
      body: "الوسادة ديال السيليكون كتتعصر ملي كتحط رجلك، وكترجع لشكلها ملي كترفعها. الغلاف كيلم الكعب من اللور، والسكراتش كيخليه ثابت.",
      bullets: ["وسادة سيليكون بالحبيبات", "غلاف كيلم الكعب من اللور", "سكراتش فوق الرجل"],
      image: "/images/talona/press-v2.webp",
    },
    {
      kind: "materials",
      title: "سيليكون، قماش طري، وسكراتش",
      body: "اللي كتشوف: غلاف زرق من قماش طري كيتمد، وسادة سيليكون كحلة بالحبيبات من الداخل، وشريط سكراتش كحل.",
      bullets: [],
      cards: [
        { title: "سيليكون بالحبيبات", latin: "Gel de silicone", body: "كيتعصر تحت الكعب ملي كتمشي." },
        { title: "قماش كيتمد", latin: "Tissu extensible", body: "كيلم الكعب بلا ما يزير." },
        { title: "شريط سكراتش", latin: "Bande auto-agrippante", body: "كيتسد على قد الرجل." },
      ],
      image: "/images/talona/hero-v2.webp",
    },
  ],
  steps: [
    { title: "دخل الكعب", body: "دخل الكعب فالغلاف، باش الوسادة ديال السيليكون تجي تحت الكعب نيشان." },
    { title: "سد السكراتش", body: "دور الشريط فوق الرجل وسدو، بلا ما تزيرو بزاف." },
    { title: "خليه معاك", body: "فالدار ولا فالخدمة. إلا حسيتي بشي حاجة ماشي مريحة، حيدو." },
  ],
  stepsImage: "/images/talona/strap.webp",
  stepsImageAlt: "امرأة جالسة كتسد السكراتش ديال كينيدو طالونا على رجلها",
  scienceImageAlt: "صبع كيضغط على وسادة السيليكون ديال طالونا",
  solutionAlt: "صبع كيضغط على وسادة السيليكون ديال طالونا",
  kitImageAlt: "زوج كينيدو طالونا الزرق بالسيليكون والسكراتش",
  comparisonOriginal: [
    "كيتلبس على الكعب نيشان، وما كيزلقش",
    "سيليكون طري تحت الكعب، وسكراتش كيتسد على قدك",
    "كنعيطو ليك نأكدو، كتخلص عند الباب، والتبديل فابور فـ 14 يوم",
  ],
  faqExtra: [
    {
      q: "واش كيناسب القد ديالي؟",
      a: "الشريط ديال السكراتش كيتسد على قد الرجل. قول لينا نمرة الصباط ديالك فالمكالمة ديال التأكيد، ونأكدو معاك قبل ما نصيفطو. إلا ما ناسبكش، التبديل فابور فـ 14 يوم.",
    },
    {
      q: "واش نقدر نلبسو مع الصباط؟",
      a: "كيتلبس حافي فالدار، ولا داخل صباط واسع شوية. فصباط ضيق يقدر يكون سميك.",
    },
    {
      q: "واش هو زوج ولا وحدة؟",
      a: "كل زوج فيه جوج: وحدة للرجل اليمنى ووحدة لليسرى.",
    },
  ],
  honestyExtra: "إلا عندك السكري، جرح فالرجل، ولا مشكل فالدورة الدموية فالرجلين، شاور الطبيب قبل ما تستعملو.",
  crossSellPitches: {},
  gallery: [
    { src: "/images/talona/hero-v2.webp", label: "الزوج", alt: "زوج كينيدو طالونا الزرق بالسيليكون والسكراتش", fit: "cover" },
    { src: "/images/talona/wear.webp", label: "ملبوس", alt: "جوج رجلين لابسين طالونا فوق الزليج", fit: "cover" },
    { src: "/images/talona/press-v2.webp", label: "السيليكون", alt: "صبع كيضغط على وسادة السيليكون بالحبيبات", fit: "cover" },
    { src: "/images/talona/strap.webp", label: "كيفاش يتلبس", alt: "امرأة كتسد السكراتش ديال طالونا فوق الرجل", fit: "cover" },
    { src: "/images/talona/standing.webp", label: "طول النهار", alt: "امرأة واقفة فالحانوت ديالها", fit: "cover", focus: "center 30%" },
  ],
  image: "/images/talona/hero-v2.webp",
  metaDescription: "كينيدو طالونا — حامي الكعب بوسادة سيليكون طرية وشريط سكراتش، لراحة الكعب فالوقفة والمشي. توصيل مجاني، والخلاص نقداً عند الباب.",
};

/**
 * Test product (Dec 2026): memory-foam knee pillow for side sleepers. Not stocked yet.
 * The photos are AI images of the generic product. Replace them with real photos once stock arrives.
 * Comfort wording only. No sciatica, spine or medical claims.
 * TODO before ads: confirm size, strap and whether the cover comes off, with the supplier.
 */
const dorma: Product = {
  slug: "kenidoux-dorma",
  nameAr: "كينيدو دورما",
  nameEn: "Kinédoux Dorma™",
  latinSubtitle: "Kinédoux Dorma™ — Coussin entre les genoux",
  category: "راحة النعاس على الجنب",
  cardHeading: "كينيدو دورما — مخدة الركابي للنعاس على الجنب",
  cardSubheading: "مخدة ميموري فوم كتحطها بين الركابي، وحزام كيخليها فبلاصتها وأنت كتقلب فالليل.",
  outcome: "نعسة على الجنب، والركابي مرتاحين",
  chips: ["ميموري فوم", "حزام", "بين الركابي"],
  testimonials: [],
  painScene: "كتنعس على الجنب، والركابي لاصقين فبعضياتهم، والرجل الفوقانية كتطيح لقدام. كتقلب الليل كامل وما لقيتيش الجلسة.",
  whoFor: ["اللي كينعسو على الجنب", "اللي كيقلبو بزاف فالليل", "هدية للواليدين"],
  whoIcons: ["people", "people", "people"],
  hasGuide: false,
  howTitle: "حطها بين الركابي، سد الحزام، ونعس",
  finalTitle: "الركابي فبلاصتهم، والليلة أهدى.",
  compareTitle: "علاش تختار كينيدو دورما؟",
  compareMarket: [
    "مخدة عادية بين الركابي كتزلق وكتطيح ملي كتقلب",
    "مخدة الراس كبيرة بزاف بين الرجلين",
    "شراء بلا تأكيد بالتيليفون وبلا تبديل",
  ],
  photos: {
    problem: "/images/dorma/problem.webp",
    solution: "/images/dorma/detail.webp",
    how: "/images/dorma/sleep.webp",
    box: "/images/dorma/hero.webp",
  },
  scarcityBadge: "توصيل مجاني بعد التأكيد · الخلاص نقداً عند الباب",
  scarcityShort: "توصيل فابور",
  stock: 0,
  viewers: 0,
  price: 169,
  compareAt: 169,
  crossSellPrice: 169,
  crossSellNote: "",
  offers: [
    {
      id: "dorma-1",
      title: "مخدة وحدة",
      subtitle: "كينيدو دورما + الحزام + التوصيل المجاني",
      units: 1,
      price: 169,
      compareAt: 169,
      badge: "توصيل مجاني",
    },
    {
      id: "dorma-2",
      title: "جوج مخدات — ليك وللواليدين",
      subtitle: "وحدة ليك ووحدة للواليدين. التانية بـ 110 د.م بدل 169، فنفس الكولية.",
      units: 2,
      price: 279,
      compareAt: 338,
      badge: "هدية للدار",
      isDefault: true,
    },
  ],
  bonuses: [
    "ميموري فوم كتاخد شكل الركابي",
    "حزام كيخليها فبلاصتها فالليل",
    "كتنعس على الجنب والركابي ما كيتلاصقوش",
    "توصيل مجاني حتى لباب الدار",
  ],
  kitTitle: "شنو كيجي فالكولية ديالك؟",
  kitContents: ["مخدة كينيدو دورما بالحزام ديالها، على كل مخدة طلبتي", "توصيل مجاني حتى لباب الدار"],
  heroHook: {
    title: "كتنعس على الجنب؟ الركابي ديالك محتاجين بلاصة.",
    body: "كينيدو دورما: مخدة ميموري فوم بين الركابي، مع حزام باش تبقى فبلاصتها حتى وأنت كتقلب.",
  },
  sections: [
    {
      kind: "emotional",
      title: "الليل كامل كتقلب، وما لقيتيش الجلسة",
      body: "ملي كتنعس على الجنب، الركبة كتحط على الركبة والرجل الفوقانية كتطيح. دورما كتفرق بيناتهم بمخدة طرية.",
      bullets: ["كتفرق بين الركابي", "الرجل الفوقانية كتبقى فبلاصتها", "كتقلب وهي معاك بالحزام"],
      image: "/images/dorma/problem.webp",
    },
    {
      kind: "science",
      title: "ميموري فوم كتاخد شكل الركابي",
      body: "الفوم كيغطس شوية تحت الركبة وكيرجع لشكلو. الحزام كيتسد على رجل وحدة باش ما تطيحش المخدة فالليل.",
      bullets: ["فوم كيتبع شكل الركبة", "حزام كيتسد على رجل وحدة", "خفيفة وكتهزها معاك"],
      image: "/images/dorma/detail.webp",
    },
    {
      kind: "materials",
      title: "فوم، غطاء، وحزام",
      body: "اللي كتشوف: مخدة ميموري فوم بشكل الركابي، غطاء ناعم، وحزام.",
      bullets: [],
      cards: [
        { title: "ميموري فوم", latin: "Mousse à mémoire de forme", body: "كتاخد شكل الركابي وكترجع لشكلها." },
        { title: "غطاء ناعم", latin: "Housse douce", body: "ناعم على الجلد." },
        { title: "حزام", latin: "Sangle", body: "كيخلي المخدة فبلاصتها وأنت كتقلب." },
      ],
      image: "/images/dorma/hero.webp",
    },
  ],
  steps: [
    { title: "حطها بين الركابي", body: "الجهة العريضة لفوق، والركابي فالبلايص ديالهم." },
    { title: "سد الحزام", body: "سد الحزام على رجل وحدة باش تبقى المخدة معاك ملي تقلب." },
    { title: "نعس على الجنب", body: "إلا حسيتي بشي حاجة ماشي مريحة، حيدها." },
  ],
  stepsImage: "/images/dorma/sleep.webp",
  stepsImageAlt: "امرأة ناعسة على الجنب ومخدة كينيدو دورما بين الركابي",
  scienceImageAlt: "مخدة كينيدو دورما من قريب: الفوم والحزام",
  solutionAlt: "مخدة كينيدو دورما من قريب: الفوم والحزام",
  kitImageAlt: "مخدة كينيدو دورما والحزام",
  comparisonOriginal: [
    "شكل كيجي بين الركابي، وحزام كيخليها فبلاصتها",
    "ميموري فوم كترجع لشكلها",
    "كنعيطو ليك نأكدو، كتخلص عند الباب، والتبديل فابور فـ 14 يوم",
  ],
  faqExtra: [
    {
      q: "واش كتطيح ملي كنتقلب فالليل؟",
      a: "الحزام كيتسد على الرجل، وكيخلي المخدة فبلاصتها وأنت كتقلب.",
    },
    {
      q: "واش نقدر نستعملها إلا كنعس على الظهر؟",
      a: "دورما مصممة للنعاس على الجنب. على الظهر، كاين اللي كيحطها تحت الركابي إلا لقا راحتو.",
    },
    {
      q: "واش نقدر نشوف القياس قبل ما نخلص؟",
      a: "إيه. كتخلص نقداً ملي الكولية فيدك، وإلا ما ناسباتكش، التبديل فابور فـ 14 يوم.",
    },
  ],
  crossSellPitches: {},
  gallery: [
    { src: "/images/dorma/hero.webp", label: "المخدة", alt: "مخدة كينيدو دورما بالحزام ديالها فوق الناموسية", fit: "cover" },
    { src: "/images/dorma/sleep.webp", label: "فالليل", alt: "امرأة ناعسة على الجنب ومخدة دورما بين الركابي", fit: "cover" },
    { src: "/images/dorma/detail.webp", label: "الفوم", alt: "الفوم والحزام ديال دورما من قريب", fit: "cover" },
    { src: "/images/dorma/problem.webp", label: "بلا مخدة", alt: "ناعسة على الجنب والركابي لاصقين", fit: "cover" },
    { src: "/images/dorma/morning.webp", label: "الصباح", alt: "راجل جالس على الناموسية فالصباح وفيدو مخدة دورما", fit: "cover" },
  ],
  image: "/images/dorma/hero.webp",
  metaDescription: "كينيدو دورما — مخدة ميموري فوم بين الركابي للي كينعسو على الجنب، مع حزام. توصيل مجاني، والخلاص نقداً عند الباب.",
};

/**
 * Test product (Dec 2026): pink rechargeable heated waist belt with a small screen. Not stocked yet.
 * The photos are AI images made from the supplier photo. Replace them with real photos once stock arrives.
 * Comfort wording only: warmth, no period-pain, cramp or medical claims.
 * TODO before ads: confirm with the supplier the heat levels, whether it also vibrates, battery time,
 * and that a charging cable is in the box.
 */
const rosa: Product = {
  slug: "kenidoux-rosa",
  nameAr: "كينيدو روزا",
  nameEn: "Kinédoux Rosa™",
  latinSubtitle: "Kinédoux Rosa™ — Ceinture chauffante sans fil",
  category: "دفء أسفل الكرش والظهر",
  cardHeading: "كينيدو روزا — حزام دافي بلا خيط لأسفل الكرش",
  cardSubheading: "حزام وردي كيتشارجا، كتسديه على أسفل الكرش ولا الظهر وكتختاري الحرارة من البوطونات. دفء خفيف فالدار، فالخدمة ولا فالفراش.",
  outcome: "دفء خفيف على أسفل الكرش، فين ما كنتي",
  chips: ["بلا خيط", "كيتشارجا", "شاشة صغيرة"],
  testimonials: [],
  painScene: "أيام الدورة، ولا نهار بارد. كتلقاي راسك ملفوفة فالمانطا، وبغيتي غير شوية ديال الدفء على الكرش باش تكمّلي نهارك.",
  whoFor: ["البنات والعيالات فأيام الدورة", "اللي كيبرد ليهم الكرش والظهر فالشتا", "هدية لختك، مراتك ولا ماماك"],
  whoIcons: ["people", "people", "people"],
  hasGuide: false,
  howTitle: "سديه، شعليه، واختاري الحرارة",
  finalTitle: "شوية ديال الدفء، وكمّلي نهارك.",
  compareTitle: "علاش تختاري كينيدو روزا؟",
  compareMarket: [
    "قرعة الما السخون كتبرد دغيا وخاصك تبقاي ممدودة",
    "الكوسان الكهربائي مربوط بالخيط فالحيط",
    "شراء بلا تأكيد بالتيليفون وبلا تبديل",
  ],
  photos: {
    problem: "/images/rosa/problem.webp",
    solution: "/images/rosa/detail.webp",
    how: "/images/rosa/sofa.webp",
    box: "/images/rosa/hero.webp",
  },
  scarcityBadge: "توصيل مجاني بعد التأكيد · الخلاص نقداً عند الباب",
  scarcityShort: "توصيل فابور",
  stock: 0,
  viewers: 0,
  price: 199,
  compareAt: 199,
  crossSellPrice: 199,
  crossSellNote: "",
  offers: [
    {
      id: "rosa-1",
      title: "حزام واحد",
      subtitle: "كينيدو روزا + التوصيل المجاني",
      units: 1,
      price: 199,
      compareAt: 199,
      badge: "توصيل مجاني",
    },
    {
      id: "rosa-2",
      title: "جوج — ليك ولختك",
      subtitle: "واحد ليك وواحد لختك ولا ماماك. التاني بـ 149 د.م بدل 199، فنفس الكولية.",
      units: 2,
      price: 348,
      compareAt: 398,
      badge: "هدية",
      isDefault: true,
    },
  ],
  bonuses: [
    "دفء خفيف كتحسي بيه على أسفل الكرش",
    "بلا خيط: كيتشارجا وكتمشي بيه",
    "شاشة كتبين ليك المستوى والشارج",
    "توصيل مجاني حتى لباب الدار",
  ],
  kitTitle: "شنو كيجي فالكولية ديالك؟",
  kitContents: ["حزام كينيدو روزا: الجهاز والحزام المطاطي، على كل حزام طلبتي", "توصيل مجاني حتى لباب الدار"],
  heroHook: {
    title: "أيام الدورة ولا نهار بارد؟ كرشك كيستاهل شوية ديال الدفء.",
    body: "كينيدو روزا: حزام دافي بلا خيط، كتسديه على أسفل الكرش وكتختاري الحرارة من البوطونات، وكتكمّلي نهارك عادي.",
  },
  sections: [
    {
      kind: "emotional",
      title: "بغيتي غير شوية ديال الدفء",
      body: "قرعة الما السخون كتبرد، والمانطا ما كتخليكش تتحركي. روزا كتعطيك دفء خفيف على أسفل الكرش وأنت قاعدة، خدامة ولا ممدودة.",
      bullets: ["دفء على أسفل الكرش", "كتحركي بيه بلا خيط", "كيتلبس فوق حوايج خفاف"],
      image: "/images/rosa/problem.webp",
    },
    {
      kind: "science",
      title: "الحرارة فيدك",
      body: "كتشعليه من البوطونة وكتختاري المستوى اللي مرتاحة معاه. الشاشة كتبين ليك المستوى والشارج، والحزام المطاطي كيتسد على قدّك.",
      bullets: ["بوطونات فوق الجهاز", "شاشة كتبين المستوى", "حزام مطاطي كيتقاد على القد"],
      image: "/images/rosa/detail.webp",
    },
    {
      kind: "materials",
      title: "الجهاز، الشاشة، والحزام",
      body: "اللي كتشوفي: جهاز وردي ناعم بشاشة صغيرة، وحزام رمادي مطاطي.",
      bullets: [],
      cards: [
        { title: "جهاز ناعم", latin: "Boîtier doux", body: "وردي وخفيف، كيتحط على الكرش ولا الظهر." },
        { title: "شاشة صغيرة", latin: "Écran LED", body: "كتبين ليك المستوى والشارج." },
        { title: "حزام مطاطي", latin: "Sangle élastique", body: "كيتسد على قدّك." },
      ],
      image: "/images/rosa/hero.webp",
    },
  ],
  steps: [
    { title: "شارجيه", body: "شارجي الحزام قبل أول استعمال، بحال التيليفون." },
    { title: "سديه وشعليه", body: "سدي الحزام على أسفل الكرش ولا الظهر فوق حوايج خفاف، وشعليه من البوطونة." },
    { title: "اختاري الحرارة", body: "بداي بالمستوى اللي تحت. إلا حسيتي بسخانة بزاف، نقصي ولا حيديه." },
  ],
  stepsImage: "/images/rosa/sofa.webp",
  stepsImageAlt: "امرأة مغربية جالسة فالصالون وحزام كينيدو روزا على كرشها",
  scienceImageAlt: "يد كتورك على البوطونة ديال حزام كينيدو روزا، والشاشة شاعلة",
  solutionAlt: "يد كتورك على البوطونة ديال حزام كينيدو روزا، والشاشة شاعلة",
  kitImageAlt: "حزام كينيدو روزا الوردي بالحزام الرمادي",
  comparisonOriginal: [
    "بلا خيط: كتمشي بيه فالدار وفالخدمة",
    "كتختاري الحرارة من البوطونات وكتشوفيها فالشاشة",
    "كنعيطو ليك نأكدو، كتخلصي عند الباب، والتبديل فابور فـ 14 يوم",
  ],
  faqExtra: [
    {
      q: "واش فيه خيط؟",
      a: "لا. كيتشارجا، ومن بعد كتسديه وكتمشي بيه فالدار ولا فالخدمة.",
    },
    {
      q: "واش نقدر نلبسو على الجلد؟",
      a: "الأحسن تلبسيه فوق حوايج خفاف، ماشي على الجلد مباشرة، وبداي ديما بالمستوى اللي تحت.",
    },
    {
      q: "واش كيناسب القد ديالي؟",
      a: "الحزام مطاطي وكيتسد على القد. إلا ما ناسبكش، التبديل فابور فـ 14 يوم.",
    },
  ],
  honestyExtra: "ما تنعسيش بيه وهو شاعل، ما تحطيهش على جلد مجروح، وإلا كنتي حاملة ولا عندك مشكل صحي، شاوري الطبيب قبل.",
  crossSellPitches: {},
  gallery: [
    { src: "/images/rosa/hero.webp", label: "الحزام", alt: "حزام كينيدو روزا الوردي بالشاشة والحزام الرمادي", fit: "cover" },
    { src: "/images/rosa/sofa.webp", label: "فالدار", alt: "امرأة مغربية فالصالون وحزام روزا على كرشها", fit: "cover" },
    { src: "/images/rosa/detail.webp", label: "البوطونات", alt: "يد كتورك على البوطونة والشاشة شاعلة", fit: "cover" },
    { src: "/images/rosa/desk.webp", label: "فالخدمة", alt: "امرأة خدامة على البيسي وحزام روزا عليها", fit: "cover" },
    { src: "/images/rosa/problem.webp", label: "نهار بارد", alt: "امرأة ممدودة فالفراش ملفوفة فالمانطا", fit: "cover" },
  ],
  image: "/images/rosa/hero.webp",
  metaDescription: "كينيدو روزا — حزام دافي بلا خيط لأسفل الكرش والظهر، كيتشارجا وكتختاري الحرارة. توصيل مجاني، والخلاص نقداً عند الباب.",
};

/**
 * Test product (Dec 2026): long knee warmers, charcoal outer fabric, cream fleece lining with a grey plush knee patch, long velcro strap. Sold as a pair. Not stocked yet.
 * The photos are AI images made from the supplier photo. Replace them with real photos once stock arrives.
 * Comfort wording only: warmth in the cold, no knee-pain, arthritis or medical claims.
 * TODO before ads: confirm the lining material (never call it wool until confirmed), sizes and washing with the supplier.
 */
const genua: Product = {
  slug: "kenidoux-genua",
  nameAr: "كينيدو جينوا",
  nameEn: "Kinédoux Genua™",
  latinSubtitle: "Kinédoux Genua™ — Genouillères chaudes doublées",
  category: "دفء الركابي فالبرد",
  cardHeading: "كينيدو جينوا — ركابيات دافيين مبطنين بالفرو",
  cardSubheading: "من برا قماش رمادي، ومن الداخل بطانة فرو بيضا طرية، وفرو رمادي سميك على الركبة. بشريط سكراتش كيخليهم فبلاصتهم.",
  outcome: "ركابي دافيين فأيام البرد",
  chips: ["بطانة فرو", "شريط سكراتش", "زوج كامل"],
  testimonials: [],
  painScene: "الصباح بارد، والأرض باردة، والركابي أول حاجة كتحس بالبرد. كتلبس جوج سراول وباقي ما دفيتيش.",
  whoFor: ["اللي كيحسو بالبرد فالركابي", "الواليدين فالشتا", "اللي خدامين فبلاصة باردة"],
  whoIcons: ["people", "people", "people"],
  hasGuide: false,
  howTitle: "دخل الرجل، طلعو للركبة، وسد السكراتش",
  finalTitle: "ركابي دافيين، والشتا أخف.",
  compareTitle: "علاش تختار كينيدو جينوا؟",
  compareMarket: [
    "تقاشر طوال كيطيحو وكيتجمعو تحت الركبة",
    "ركابيات رقاق بلا بطانة",
    "شراء بلا تأكيد بالتيليفون وبلا تبديل",
  ],
  photos: {
    problem: "/images/genua/cold.webp",
    solution: "/images/genua/lining.webp",
    how: "/images/genua/man-v3.webp",
    box: "/images/genua/hero-v2.webp",
  },
  scarcityBadge: "توصيل مجاني بعد التأكيد · الخلاص نقداً عند الباب",
  scarcityShort: "توصيل فابور",
  stock: 0,
  viewers: 0,
  price: 179,
  compareAt: 179,
  crossSellPrice: 179,
  crossSellNote: "",
  offers: [
    {
      id: "genua-1",
      title: "زوج واحد",
      subtitle: "زوج ركابيات جينوا + التوصيل المجاني",
      units: 1,
      price: 179,
      compareAt: 179,
      badge: "توصيل مجاني",
    },
    {
      id: "genua-2",
      title: "جوج أزواج — ليك وللواليدين",
      subtitle: "زوج ليك وزوج للواليدين. التاني بـ 139 د.م بدل 179، فنفس الكولية.",
      units: 2,
      price: 318,
      compareAt: 358,
      badge: "هدية للدار",
      isDefault: true,
    },
  ],
  bonuses: [
    "بطانة فرو طرية من الداخل",
    "فرو رمادي سميك على الركبة",
    "شريط سكراتش كيشد فوق الركبة",
    "توصيل مجاني حتى لباب الدار",
  ],
  kitTitle: "شنو كيجي فالكولية ديالك؟",
  kitContents: ["جوج ركابيات (يمين وشمال) فكل زوج طلبتي", "توصيل مجاني حتى لباب الدار"],
  heroHook: {
    title: "الركابي ديالك كيبردو قبل كلشي؟ عطيهم الدفء اللي كيستاهلو.",
    body: "كينيدو جينوا: زوج ركابيات طوال، مبطنين من الداخل بفرو طري، بشريط سكراتش باش يبقاو فبلاصتهم طول النهار.",
  },
  sections: [
    {
      kind: "emotional",
      title: "البرد كيبدا من الركابي",
      body: "فالصباح، فالليل، ولا فالخدمة فبلاصة باردة: الركابي كيبقاو تحت سروال رقيق. جينوا كتغطيهم ببطانة فرو طرية.",
      bullets: ["كيغطي الركبة كاملة", "فالدار وفالخدمة", "ليك وللواليدين"],
      image: "/images/genua/cold.webp",
    },
    {
      kind: "science",
      title: "فرو من الداخل، وكيبقاو فبلاصتهم",
      body: "من الداخل بطانة فرو بيضا طرية، وعلى الركبة فرو رمادي أسمك. والشريط ديال السكراتش كيتسد فالفوق باش ما يطيحوش.",
      bullets: ["بطانة فرو بيضا", "فرو أسمك على الركبة", "شريط سكراتش فالفوق"],
      image: "/images/genua/lining.webp",
    },
    {
      kind: "materials",
      title: "قماش، فرو، وسكراتش",
      body: "اللي كتشوف: قماش رمادي غامق من برا بخياطة زيكزاك، بطانة فرو بيضا من الداخل، فرو رمادي على الركبة، وشريط سكراتش كحل.",
      bullets: [],
      cards: [
        { title: "بطانة فرو", latin: "Doublure polaire", body: "طرية على الجلد من الداخل." },
        { title: "فرو الركبة", latin: "Zone genou en peluche", body: "أسمك شوية على الركبة." },
        { title: "شريط سكراتش", latin: "Bande auto-agrippante", body: "كيخلي الركابية فبلاصتها." },
      ],
      image: "/images/genua/hero-v2.webp",
    },
  ],
  steps: [
    { title: "دخل الرجل", body: "دخل الرجل من الفوق، وطلع الركابية حتى تغطي الركبة كاملة." },
    { title: "سد السكراتش", body: "دور الشريط فوق الركبة وسدو، بلا ما تزيرو بزاف." },
    { title: "خليه معاك", body: "فالدار، فالخدمة ولا فالليل. إلا حسيتي بشي حاجة ماشي مريحة، حيدو." },
  ],
  stepsImage: "/images/genua/man-v3.webp",
  stepsImageAlt: "راجل مغربي جالس على الناموسية كيسد السكراتش ديال ركابيات كينيدو جينوا",
  scienceImageAlt: "بطانة الفرو ديال كينيدو جينوا من قريب",
  solutionAlt: "بطانة الفرو ديال كينيدو جينوا من قريب",
  kitImageAlt: "زوج ركابيات كينيدو جينوا: الوجه الرمادي والبطانة البيضا",
  comparisonOriginal: [
    "مبطنين بالفرو من الداخل، وفرو أسمك على الركبة",
    "شريط سكراتش كيخليهم فبلاصتهم",
    "كنعيطو ليك نأكدو، كتخلص عند الباب، والتبديل فابور فـ 14 يوم",
  ],
  faqExtra: [
    {
      q: "واش كيناسب القد ديالي؟",
      a: "الشريط ديال السكراتش كيتسد على القد ديالك. إلا ما ناسبكش، التبديل فابور فـ 14 يوم.",
    },
    {
      q: "واش نقدر نلبسو تحت السروال؟",
      a: "تحت سروال واسع ولا جلابة، إيه. تحت سروال ضيق يقدر يكون سميك، والأحسن فوق البيجامة فالدار.",
    },
    {
      q: "واش هو زوج ولا وحدة؟",
      a: "كل زوج فيه جوج ركابيات، وحدة لكل رجل.",
    },
  ],
  honestyExtra: "إلا عندك جرح، نفخة ولا مشكل فالدورة الدموية فالرجلين، شاور الطبيب قبل ما تلبسو.",
  crossSellPitches: {},
  gallery: [
    { src: "/images/genua/hero-v2.webp", label: "الزوج", alt: "زوج ركابيات كينيدو جينوا: الوجه الرمادي والبطانة البيضا", fit: "cover" },
    { src: "/images/genua/sofa-v2.webp", label: "فالدار", alt: "امرأة مغربية فالصالون لابسة ركابيات جينوا وكتقرا", fit: "cover" },
    { src: "/images/genua/man-v3.webp", label: "كيفاش يتلبس", alt: "راجل كيسد السكراتش ديال ركابية جينوا", fit: "cover" },
    { src: "/images/genua/lining.webp", label: "البطانة", alt: "يد كتضغط على بطانة الفرو من قريب", fit: "cover" },
    { src: "/images/genua/cold.webp", label: "الصباح البارد", alt: "امرأة جالسة حدا الشرجم فصباح بارد", fit: "cover" },
  ],
  image: "/images/genua/hero-v2.webp",
  metaDescription: "كينيدو جينوا — زوج ركابيات مبطنين بالفرو بشريط سكراتش، لدفء الركابي فالبرد. توصيل مجاني، والخلاص نقداً عند الباب.",
};

export const PRODUCTS: Product[] = [lumba, posta, calma, palma, talona, dorma, rosa, genua];
export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));

export function getProduct(slug: string): Product | undefined {
  return PRODUCT_MAP[slug];
}

export function defaultOffer(product: Product): Offer {
  return product.offers.find((o) => o.isDefault) ?? product.offers[0];
}

export function singleOffer(product: Product): Offer {
  return product.offers[0];
}

export function fullKitOffer(): { product: Product; offer: Offer } {
  const offer = calma.offers.find((o) => o.includes) as Offer;
  return { product: calma, offer };
}

export function isBundleOffer(offer: Offer): boolean {
  return Boolean(offer.includes && offer.includes.length > 1);
}

/** The line the API already prices. The bundle is always kenidoux-calma / calma-3. */
export function submitLine(page: Product, offer: Offer): { product_slug: ProductSlug; offer_id: string } {
  if (isBundleOffer(offer)) {
    const kit = fullKitOffer();
    return { product_slug: kit.product.slug, offer_id: kit.offer.id };
  }
  return { product_slug: page.slug, offer_id: offer.id };
}

/** Cross-sell candidates for a cart: products not yet included, ordered by the doc-02 matrix. */
export function crossSellOrder(primary: ProductSlug): ProductSlug[] {
  const matrix: Record<ProductSlug, ProductSlug[]> = {
    "kenidoux-lumba": ["kenidoux-calma", "kenidoux-posta"],
    "kenidoux-posta": ["kenidoux-calma", "kenidoux-lumba"],
    "kenidoux-calma": ["kenidoux-lumba", "kenidoux-posta"],
    "kenidoux-palma": ["kenidoux-lumba", "kenidoux-calma"],
    "kenidoux-talona": ["kenidoux-palma", "kenidoux-lumba"],
    "kenidoux-dorma": ["kenidoux-palma", "kenidoux-lumba"],
    "kenidoux-rosa": ["kenidoux-genua", "kenidoux-palma"],
    "kenidoux-genua": ["kenidoux-rosa", "kenidoux-palma"],
  };
  return matrix[primary];
}
