import { PRODUCTS, type Product, type ProductSlug } from "@/data/products";

import type { Locale } from "./locale";
import { uiCopy } from "./ui";
import { deepMerge } from "./merge";

const free = { fr: "Livraison offerte", en: "Free delivery" };
const popular = { fr: "Cadeau", en: "Gift" };
const kitBadge = { fr: "Pack complet", en: "Full kit" };

function offers(locale: "fr" | "en", rows: Array<{ title: string; subtitle: string; badge: string }>) {
  return rows;
}

const FR = {
  "kenidoux-lumba": {
    painScene:
      "Des heures sur la chaise ou au volant, et en vous levant, le bas du dos est lourd. Vous n’êtes pas seul : c’est le cas de beaucoup de gens qui travaillent assis.",
    whoFor: ["Les chauffeurs et ceux qui travaillent assis", "Ceux qui se fatiguent dans la journée", "Les parents : simple à utiliser"],
    howTitle: "3 étapes simples, 10 minutes par jour",
    finalTitle: "Votre dos travaille avec vous. Donnez-lui un vrai soutien aujourd’hui.",
    compareTitle: "Pourquoi choisir Kinédoux plutôt qu’une ceinture du marché ?",
    compareMarket: [
      "Matière fine qui se détend et perd l’air",
      "Sans guide en darija et sans suivi",
      "Sans échange clair",
      "Une seule taille, peu confortable",
      "Une pub générique, sans suivi après la commande",
    ],
    stepsImageAlt: "Le guide illustré Kinédoux en darija — 3 étapes",
    kitImageAlt: "Dans la boîte : la ceinture, la pompe, la rallonge et le guide",
    gallery: [
      { alt: "La ceinture gonflable Kinédoux Lumba et sa pompe" },
      { alt: "Un commerçant porte la ceinture Kinédoux Lumba et tient la pompe" },
      { alt: "Kinédoux Lumba avant et après le gonflage — les colonnes d’air se lèvent" },
      { alt: "Une femme porte la ceinture Kinédoux Lumba au salon" },
      { alt: "Un chauffeur porte la ceinture Kinédoux Lumba en voiture" },
      { alt: "Dans la boîte : la ceinture, la pompe, la rallonge et le guide" },
      { alt: "Le guide illustré Kinédoux en darija — 3 étapes" },
    ],
    nameAr: "Kinédoux Lumba",
    category: "Confort du bas du dos",
    cardHeading: "Kinédoux Lumba — ceinture du bas du dos",
    cardSubheading: "Soutien léger après la conduite, une longue position assise ou la station debout. Les colonnes d’air se gonflent en quelques pressions, assis ou au volant.",
    outcome: "Le bas du dos plus léger après la conduite et les longues heures assises",
    chips: ["Assis ou au volant", "5 pressions", "70–130 cm"],
    scarcityBadge: "Livraison offerte après confirmation · paiement à la porte",
    scarcityShort: free.fr,
    crossSellNote: "au lieu de 499 DH",
    offers: offers("fr", [
      { title: "Une ceinture", subtitle: "Lumba + pompe + rallonge + guide + livraison offerte", badge: free.fr },
      { title: "Deux ceintures — pour vous et vos parents", subtitle: "Une pour vous, une pour un parent. La deuxième à 350 DH au lieu de 499, dans le même colis.", badge: popular.fr },
    ]),
    bonuses: [
      "Pompe à air manuelle avec valve de sécurité",
      "Rallonge pour les tours de taille de 70 à 130 cm",
      "Guide Kinédoux en darija et en français, routine de 10 minutes",
      "Livraison offerte jusqu’à la porte + paiement à la réception",
    ],
    kitTitle: "Qu’est-ce qui arrive dans votre colis ?",
    kitContents: [
      "Ceinture à air Kinédoux Lumba",
      "Pompe à air manuelle avec valve de sécurité",
      "Rallonge de 70 à 130 cm",
      "Guide illustré en darija et en français",
      "Livraison rapide et offerte jusqu’à la porte",
    ],
    heroHook: {
      title: "Rester assis et conduire pèsent sur le bas du dos. Le soutien peut rester simple.",
      body: "Kinédoux Lumba se ferme à la taille et se gonfle en quelques pressions. Un soutien léger assis, au volant ou au travail — sans électronique.",
    },
    sections: [
      {
        title: "Un peu de légèreté à la maison, au travail et pour la prière",
        body: "Quand le bas du dos est lourd, se lever, s’incliner et même dormir paraît plus dur. Lumba se gonfle verticalement en 5 pressions pour un appui stable, sans bloquer le mouvement.",
        bullets: ["Se gonfle en 5 pressions de pompe", "Confortable debout, en inclinaison et au repos", "Ne gêne pas en voiture ni au bureau"],
      },
      {
        title: "Colonnes d’air verticales : un soutien de l’intérieur, pas une sangle sur le ventre",
        body: "Les ceintures ordinaires appuient sur le ventre. Lumba s’appuie sur des colonnes d’air qui montent quand vous gonflez, pour alléger le bas du dos.",
        bullets: ["Des colonnes verticales pour un étirement léger", "Gonflage progressif : arrêtez au confort, pas à la dureté", "Une rallonge pour la plupart des tours de taille"],
      },
      {
        title: "Des matières choisies pour garder l’air, et le confort",
        body: "Chaque couche a un rôle : tenir le gonflage, laisser la peau respirer, et vider l’air simplement.",
        cards: [
          { title: "Couche TPU dense", body: "Garde l’air sans se dégonfler trop vite." },
          { title: "Doublure maille", body: "Douce sur la peau, adaptée au climat du Maroc, sous les vêtements." },
          { title: "Valve et pompe rapides", body: "Gonflage précis, et l’air sort en une pression." },
        ],
      },
    ],
    steps: [
      { title: "Fermez la ceinture", body: "Passez Lumba autour de la taille, sur ou sous les vêtements, à une taille confortable." },
      { title: "5 pressions de pompe", body: "Gonflez jusqu’à un étirement vertical léger. Arrêtez avant que ce soit dur." },
      { title: "Reposez 10–15 minutes", body: "Commencez court les premiers jours, puis videz l’air avec la valve." },
    ],
    comparisonOriginal: ["Matière qui garde l’air", "Guide en darija et en français", "Échange offert sous 14 jours", "Rallonge de 70 à 130 cm", "Suivi depuis Casablanca"],
    crossSellPitches: {
      "kenidoux-posta": "Ajoutez la ceinture à air pour le bas du dos dans le même colis",
      "kenidoux-calma": "Ajoutez la ceinture du bas du dos dans le même colis",
      "kenidoux-palma": "Ajoutez la ceinture du bas du dos dans le même colis",
    },
    metaDescription: "Kinédoux Lumba — ceinture à air pour le bas du dos. Livraison offerte, confirmation depuis Casablanca, paiement à la porte.",
  },
  "kenidoux-posta": {
    painScene: "Toute la journée devant l’écran, la nuque et les épaules s’alourdissent sans qu’on s’en rende compte. Le soir, la fatigue se voit.",
    whoFor: ["Ceux qui travaillent sur ordinateur", "Les étudiants", "Ceux qui veulent une posture droite sans ceinture rigide"],
    howTitle: "Le jour il vous rappelle, le soir le coussin détend la nuque",
    finalTitle: "Tenez-vous droit, à l’aise, et sans que rien ne se voie sous les vêtements",
    compareTitle: "Pourquoi choisir Posta plutôt qu’une ceinture rigide ?",
    compareMarket: [
      "Des sangles dures sous les bras",
      "Sans guide en darija et sans suivi",
      "Sans échange clair",
      "Aucun suivi après la commande",
      "Une pub générique, sans suivi après la commande",
    ],
    nameAr: "Kinédoux Posta",
    category: "Posture légère et confort de la nuque",
    cardHeading: "Kinédoux Posta — posture et nuque",
    cardSubheading: "Un rappel doux quand vous vous penchez devant l’écran, et un moment de nuque le soir. Léger, sans sangle dure.",
    outcome: "Un rappel léger le jour, et du confort pour la nuque le soir",
    chips: ["Vibration discrète", "Coussin nuque", "Sans Bluetooth"],
    scarcityBadge: "Livraison offerte après confirmation · paiement à la porte",
    scarcityShort: free.fr,
    crossSellNote: "au lieu de 379 DH",
    offers: offers("fr", [
      { title: "Un pack Posta", subtitle: "Rappel + programme 14 jours + livraison offerte", badge: free.fr },
      { title: "Deux packs — pour vous et quelqu’un", subtitle: "Pour le couple, ou pour vous et un enfant qui étudie. Le second à 270 DH au lieu de 379, même colis.", badge: popular.fr },
    ]),
    bonuses: [
      "Ceinture légère avec capteur d’angle et vibration discrète",
      "Coussin de nuque",
      "Programme 14 jours en darija et en français",
      "Câble de charge USB-C — une charge tient plusieurs jours",
    ],
    kitTitle: "Qu’est-ce qui arrive dans votre colis ?",
    kitContents: [
      "Ceinture Kinédoux avec capteur d’angle et vibration discrète",
      "Coussin de nuque Kinédoux",
      "Programme 14 jours en darija et en français",
      "Câble de charge USB-C",
      "Livraison rapide et offerte jusqu’à la porte",
    ],
    heroHook: {
      title: "Les heures devant le téléphone et l’ordinateur arrondissent les épaules. La solution n’est pas une sangle dure.",
      body: "Posta est légère : dans la journée une vibration douce vous rappelle de vous redresser.",
    },
    sections: [
      {
        title: "Une posture confortable, discrète sous les vêtements",
        body: "La posture affaissée change le confort devant l’ordinateur. À la place des sangles dures, Posta reste légère et ne coupe pas sous les bras.",
        bullets: ["Légère et discrète sous les vêtements", "Pas de sangles dures sous les bras", "Pour le travail, les études et les photos"],
      },
      {
        title: "Un rappel dans la journée",
        body: "Le capteur repère l’inclinaison et envoie une vibration discrète pour vous redresser. Pas de Bluetooth, pas d’application.",
        bullets: ["Une vibration légère quand vous vous penchez trop", "Un programme de 14 jours, étape par étape", "Une touche, pas une application"],
      },
      {
        title: "Simple au quotidien : pas de Bluetooth, pas d’application",
        body: "Une touche, une batterie qui tient plusieurs jours, et des sangles souples.",
        cards: [
          { title: "Capteur d’angle", body: "Sans Bluetooth et sans ondes. Une touche, et la batterie dure." },
          { title: "Sangles souples", body: "Souples sur les épaules, pour la plupart des tailles." },
          { title: "Réglage simple", body: "Se pose sur les épaules et se règle sans outil." },
        ],
      },
    ],
    steps: [
      { title: "Activez le capteur", body: "Placez la ceinture sur les épaules et allumez d’une touche, sans application." },
      { title: "Un rappel doux", body: "Quand vous vous penchez, une vibration discrète vous rappelle de vous redresser." },
      { title: "Quelques minutes le soir", body: "Relâchez les épaules quelques minutes après la journée d’écran." },
    ],
    comparisonOriginal: ["Capteur sans Bluetooth ni application", "Programme 14 jours en darija et en français", "Échange offert sous 14 jours", "Léger sous les vêtements", "Suivi depuis Casablanca"],
    crossSellPitches: {
      "kenidoux-lumba": "Complétez avec le confort du bas du dos",
      "kenidoux-calma": "Ajoutez Calma pour les épaules après une journée d’écran",
      "kenidoux-palma": "Ajoutez le pack posture et le coussin de nuque dans le même colis",
    },
    metaDescription: "Kinédoux Posta — rappel de posture léger. Livraison offerte au Maroc et paiement à la réception.",
  },
  "kenidoux-calma": {
    painScene: "Le travail, les enfants et la maison laissent les épaules et le dos tendus. Et la hijama traditionnelle, c’est le désordre et la peur des marques.",
    whoFor: ["Les mamans après une longue journée", "Ceux qui aiment la hijama sans incision", "Avant de dormir, pour se détendre"],
    howTitle: "15 minutes avant de dormir",
    finalTitle: "Sans incision, sans feu et sans désordre.",
    compareTitle: "Pourquoi choisir Calma, sans feu et sans incision ?",
    compareMarket: [
      "La hijama traditionnelle demande du feu et des incisions",
      "Sans guide en darija et sans suivi",
      "Sans échange clair",
      "Ventouse fixe, sans bouton pour la relâcher",
      "Une pub générique, sans suivi après la commande",
    ],
    nameAr: "Kinédoux Calma",
    category: "Rituel du soir",
    cardHeading: "Kinédoux Calma — ventouses chaudes, sans marque",
    cardSubheading: "La version actuelle des ventouses : chaleur confortable et aspiration douce pour les épaules, le dos ou le genou, en 15 minutes, sans feu et sans désordre.",
    outcome: "Chaleur et aspiration douce pour les épaules avant de dormir",
    chips: ["Sans feu", "15 minutes", "Bouton relâche"],
    scarcityBadge: "S’ajoute avec Lumba : même colis, sans livraison en plus",
    scarcityShort: "Sans marque",
    crossSellNote: "au lieu de 349 DH",
    offers: offers("fr", [
      { title: "Un appareil Calma", subtitle: "Appareil + câble USB-C + livraison offerte", badge: free.fr },
      { title: "Deux appareils — épaules ou cadeau", subtitle: "Un pour vous, un pour vos parents. Le second à 250 DH au lieu de 349, même colis.", badge: popular.fr },
      { title: "Pack complet (Lumba + Posta + Calma)", subtitle: "Dos, posture et détente dans un seul colis — moins cher qu’à l’unité.", badge: kitBadge.fr },
    ]),
    bonuses: [
      "Appareil à ventouse avec chaleur douce",
      "Pochette de rangement",
      "Câble de charge USB-C",
      "Guide Kinédoux en darija et en français + livraison offerte",
    ],
    kitTitle: "Qu’est-ce qui arrive dans votre colis ?",
    kitContents: [
      "Appareil Kinédoux Calma",
      "Pochette de rangement",
      "Câble de charge USB-C",
      "Guide illustré en darija et en français",
      "Livraison rapide et offerte jusqu’à la porte",
    ],
    heroHook: {
      title: "Les épaules et le dos de la journée… 15 minutes de chaleur à la maison.",
      body: "Au Maroc, on connaît le confort des ventouses. Calma en est la version actuelle : sans marque, sans feu et sans désordre. Une chaleur qui détend, et une aspiration douce avant de dormir.",
    },
    sections: [
      {
        title: "15 minutes avant de dormir suffisent à déposer la journée",
        body: "Après le travail, le sport, ou simplement pour offrir une séance chaude à vos parents. Calma s’allume d’une touche, avec une minuterie et un bouton pour relâcher à tout moment.",
        bullets: ["Minuterie automatique (jusqu’à 20 minutes)", "Bouton pour relâcher d’une touche", "Un cadeau clair pour les parents"],
      },
      {
        title: "Chaleur + aspiration douce, dans un seul appareil",
        body: "Au lieu d’une ventouse fixe qui marque la peau, Calma alterne une prise et un relâchement doux, avec des niveaux de force et de chaleur.",
        bullets: ["Plusieurs niveaux de force et de chaleur douce", "Un rythme de prise et de relâchement", "Pour l’épaule, le dos ou le genou"],
      },
      {
        title: "Propre, sûr, et simple pour toute la maison",
        body: "Bords doux, chaleur contrôlée, et relâchement immédiat avant de retirer l’appareil.",
        cards: [
          { title: "Coupelle transparente", body: "Des bords arrondis qui glissent sur les épaules, le dos et les jambes." },
          { title: "Chaleur régulée", body: "Une chaleur stable et confortable, sans excès." },
          { title: "Bouton de relâchement", body: "Une pression arrête l’aspiration avant de retirer la coupelle." },
        ],
      },
    ],
    steps: [
      { title: "Posez et choisissez", body: "Placez la coupelle sur l’épaule, le dos ou le genou, puis choisissez la chaleur et la force." },
      { title: "Une touche, puis le repos", body: "L’aspiration chaude commence et s’arrête toute seule à la fin du temps." },
      { title: "Relâchez d’une touche", body: "Appuyez pour arrêter l’aspiration, puis retirez l’appareil doucement." },
    ],
    comparisonOriginal: ["Coupelle solide à bords doux", "Chaleur douce contrôlée", "Échange offert sous 14 jours", "Bouton de relâchement immédiat", "Suivi depuis Casablanca"],
    crossSellPitches: {
      "kenidoux-lumba": "Ajoutez les ventouses du soir pour les épaules, dans le même colis",
      "kenidoux-posta": "Ajoutez Calma après une journée d’écran",
      "kenidoux-palma": "Ajoutez les ventouses du soir pour les épaules, dans le même colis",
    },
    metaDescription: "Kinédoux Calma — ventouses chaudes pour le soir, sans marque et sans feu. Livraison offerte et paiement à la réception.",
  },
  "kenidoux-palma": {
    painScene: "La tête penchée sur le téléphone, les épaules lourdes après la journée assise. On voudrait juste des mains qui pétrissent la nuque.",
    whoFor: ["Ceux qui travaillent devant un écran", "Les parents", "Ceux qui se détendent assis ou allongés"],
    howTitle: "Posez-le, serrez la sangle, et détendez-vous assis ou allongé",
    finalTitle: "Assis ou allongé. La sangle tient l’appareil en place.",
    nameAr: "Kinédoux Palma",
    category: "Confort de la nuque",
    photos: {
      heatTitle: "De la chaleur sur la face qui touche l’épaule",
      heatBody: "La face interne chauffe doucement, et la chaleur se voit.",
    },
    cardHeading: "Kinédoux Palma — nuque et épaules",
    cardSubheading:
      "Il se fixe à la nuque avec la sangle. Les mains pétrissent les épaules, avec de la chaleur sur la face interne, assis ou allongé.",
    outcome: "Un massage de la nuque et des épaules, assis ou allongé",
    chips: ["Sangle", "Mains", "Chaleur"],
    scarcityBadge: "Livraison offerte après confirmation · paiement à la porte",
    scarcityShort: free.fr,
    crossSellNote: "au lieu de 287 DH",
    offers: offers("fr", [
      { title: "Un appareil", subtitle: "Kinédoux Palma + sangle + livraison offerte", badge: free.fr },
      { title: "Deux appareils — pour vous et la maison", subtitle: "Un pour vous, un pour la maison. Le deuxième à 212 DH au lieu de 287, dans le même colis.", badge: popular.fr },
    ]),
    bonuses: [
      "Mains qui pétrissent la nuque et les épaules",
      "Sangle pour le garder en place, assis ou allongé",
      "Chaleur sur la face qui touche l’épaule",
      "Livraison offerte jusqu’à la porte",
    ],
    kitTitle: "Qu’est-ce qui arrive dans votre colis ?",
    kitContents: ["Appareil Kinédoux Palma", "La sangle", "Livraison offerte jusqu’à la porte"],
    heroHook: {
      title: "La nuque et les épaules, après la journée, ont besoin de quelques minutes à la maison.",
      body: "Kinédoux Palma se fixe avec la sangle. Les mains pétrissent la nuque et les épaules, avec une chaleur visible sur la face interne, assis ou allongé.",
    },
    sections: [
      {
        title: "Après une longue journée, prenez un moment pour vous détendre",
        body: "Fermez la sangle et laissez les mains travailler sur la nuque et les épaules. Arrêtez quand vous êtes reposé.",
        bullets: ["La sangle tient l’appareil", "Les mains pétrissent la nuque et les épaules", "Assis au salon ou allongé"],
      },
      {
        title: "Des mains qui pétrissent, et de la chaleur sur l’épaule",
        body: "Les mains pétrissent la nuque et les épaules, et la sangle tient l’appareil. La chaleur se voit sur la face qui touche l’épaule.",
        bullets: ["Mains sur la nuque et les épaules", "Chaleur sur la face interne", "Une sangle pour qu’il reste en place"],
      },
      {
        title: "Tissu, mains et sangle",
        body: "Ce que vous voyez : un revêtement en tissu, des mains souples qui pétrissent, et une sangle sur la nuque.",
        bullets: [],
        cards: [
          { title: "Tissu", body: "Le corps qui se pose sur l’épaule." },
          { title: "Mains souples", body: "Elles pétrissent la nuque et les épaules." },
          { title: "Sangle et chaleur", body: "La sangle le tient. La face interne a une chaleur visible." },
        ],
      },
    ],
    steps: [
      { title: "Fermez la sangle", body: "Posez Palma sur la nuque et serrez la sangle pour qu’il tienne." },
      { title: "Laissez les mains travailler", body: "Elles pétrissent la nuque et les épaules. La chaleur est sur la face qui touche l’épaule." },
      { title: "Arrêtez quand vous êtes reposé", body: "Assis ou allongé. Si quelque chose ne va pas, arrêtez." },
    ],
    stepsImageAlt: "Kinédoux Palma fixé à la nuque, au repos",
    scienceImageAlt: "Kinédoux Palma sur la nuque : la main de massage, la sangle et l’appareil entier",
    solutionAlt: "Kinédoux Palma sur la nuque : la main de massage, la sangle et l’appareil entier",
    kitImageAlt: "Les mains de Kinédoux Palma, le tissu et la sangle",
    crossSellPitches: {
      "kenidoux-lumba": "Ajoutez le massage nuque et épaules dans le même colis",
      "kenidoux-posta": "Ajoutez le massage nuque et épaules dans le même colis",
      "kenidoux-calma": "Ajoutez le massage nuque et épaules dans le même colis",
    },
    gallery: [
      { label: "L’appareil", alt: "L’appareil vert Kinédoux Palma et sa sangle" },
      { label: "Sur la nuque", alt: "Kinédoux Palma fixé à la nuque et à l’épaule" },
      { label: "À la maison", alt: "Une femme assise avec Palma sur la nuque" },
      { label: "Au repos", alt: "Kinédoux Palma sur la nuque, allongée" },
      { label: "Les mains", alt: "Les mains de massage, le tissu et la sangle" },
      { label: "La chaleur", alt: "La face interne de Palma, avec de la chaleur sur l’épaule" },
    ],
    metaDescription:
      "Kinédoux Palma — massage de la nuque et des épaules, avec sangle, mains et chaleur. Livraison offerte, paiement à la porte.",
  },
  "kenidoux-talona": {
    nameAr: "Kinédoux Talona",
    category: "Confort du talon dans la chaussure",
    cardHeading: "Kinédoux Talona — talonnettes en gel de silicone",
    cardSubheading: "Deux talonnettes en silicone souple à glisser dans la chaussure. Chaque pas devient plus doux pour le talon, debout ou en marchant.",
    outcome: "Un talon plus à l’aise debout et en marchant toute la journée",
    chips: ["Silicone souple", "Dans toute chaussure", "Invisible"],
    painScene: "Toute la journée debout au travail. Le soir, le talon est lourd à chaque pas, et il reste encore le trajet du retour.",
    whoFor: ["Ceux qui travaillent debout toute la journée", "Ceux qui marchent beaucoup", "En cadeau pour vos parents"],
    howTitle: "Glissez-la dans la chaussure, et portez-la normalement",
    finalTitle: "Un pas plus doux pour le talon, dans vos propres chaussures.",
    compareTitle: "Pourquoi choisir Kinédoux Talona ?",
    scarcityBadge: "Livraison offerte après confirmation · paiement à la porte",
    scarcityShort: free.fr,
    crossSellNote: "",
    offers: offers("fr", [
      { title: "Une paire", subtitle: "Deux talonnettes Talona + livraison offerte", badge: free.fr },
      { title: "Deux paires — pour vous et la maison", subtitle: "Une paire pour vous, une pour quelqu’un à la maison. La deuxième à 70 DH au lieu de 129, dans le même colis.", badge: popular.fr },
    ]),
    bonuses: [
      "Silicone souple qui s’écrase sous le talon à chaque pas",
      "Se glisse dans les baskets et les chaussures de travail",
      "Invisible de l’extérieur",
      "Livraison offerte jusqu’à la porte",
    ],
    kitTitle: "Qu’est-ce qui arrive dans votre colis ?",
    kitContents: ["Deux talonnettes (gauche et droite) par paire commandée", "Livraison offerte jusqu’à la porte"],
    comparisonOriginal: [
      "Dans les chaussures que vous avez déjà",
      "Gel souple sous le talon, et un rebord qui tient le talon par l’arrière",
      "On vous appelle pour confirmer, vous payez à la porte, échange gratuit sous 14 jours",
    ],
    compareMarket: [
      "Des chaussures neuves, chères, à la place de celles auxquelles vous êtes habitué",
      "Une semelle fine, sans rebord pour le talon",
      "Un achat sans appel de confirmation et sans échange",
    ],
    faqExtra: [
      {
        q: "Est-ce que ça va avec ma pointure ?",
        a: "Donnez-nous votre pointure pendant l’appel de confirmation, et on vérifie avec vous avant l’envoi. Si ça ne convient pas, l’échange est gratuit sous 14 jours.",
      },
      {
        q: "Ça rentre dans des baskets et des chaussures de travail ?",
        a: "Oui, dans les baskets, les chaussures de travail et les chaussures fermées. Si la chaussure est très serrée, essayez une chaussure un peu plus large.",
      },
      {
        q: "Comment les laver ?",
        a: "À l’eau et au savon, puis laissez sécher à l’ombre avant de les remettre dans la chaussure.",
      },
    ],
    honestyExtra: "Si vous êtes diabétique, avez une plaie au pied ou un problème de circulation dans les jambes, demandez l’avis d’un médecin avant d’utiliser les talonnettes.",
    heroHook: {
      title: "Toute la journée debout ? Votre talon mérite un peu de douceur.",
      body: "Kinédoux Talona : deux talonnettes en silicone souple à placer dans la chaussure, pour que chaque pas soit plus doux pour le talon.",
    },
    sections: [
      {
        title: "On travaille debout, et c’est le talon qui paie",
        body: "Au magasin, en cuisine, à l’école ou dans la rue : le talon porte votre poids toute la journée. Talona ajoute une couche souple entre le talon et la chaussure.",
        bullets: ["Dans les chaussures que vous avez déjà", "Souple sous le talon", "Invisible de l’extérieur"],
      },
      {
        title: "Un gel souple qui s’écrase sous le talon",
        body: "Le silicone s’écrase quand vous posez le pied et reprend sa forme quand vous le levez. Le rebord arrière entoure le talon pour que la talonnette reste en place.",
        bullets: ["Centre souple sous le talon", "Rebord qui entoure le talon", "Dessous alvéolé qui tient dans la chaussure"],
      },
      {
        title: "Silicone, rebord et dessous qui tient",
        body: "Ce que vous voyez : une talonnette en silicone translucide, souple au centre, avec un rebord qui entoure le talon.",
        bullets: [],
        cards: [
          { title: "Silicone souple", body: "Il s’écrase sous le talon quand vous marchez." },
          { title: "Rebord arrière", body: "Il entoure le talon pour qu’il ne glisse pas." },
          { title: "Dessous alvéolé", body: "Il tient au fond de la chaussure." },
        ],
      },
    ],
    steps: [
      { title: "Placez-la dans la chaussure", body: "Glissez la talonnette jusqu’au fond, le rebord vers l’arrière." },
      { title: "Chaussez-vous normalement", body: "Le pied se pose sur le gel. Si la chaussure serre, essayez une chaussure un peu plus large." },
      { title: "Gardez-la toute la journée", body: "Au travail, en route ou à la maison. Si quelque chose ne va pas, retirez-la." },
    ],
    stepsImageAlt: "Une main glisse une talonnette Kinédoux Talona dans une basket blanche",
    scienceImageAlt: "Un doigt appuie sur le gel souple d’une talonnette Talona",
    solutionAlt: "Un doigt appuie sur le gel souple d’une talonnette Talona",
    kitImageAlt: "Deux talonnettes Kinédoux Talona en silicone translucide",
    gallery: [
      { label: "La paire", alt: "Deux talonnettes Kinédoux Talona en silicone translucide" },
      { label: "Dans la chaussure", alt: "Une main glisse une talonnette Talona dans une basket blanche" },
      { label: "Le gel", alt: "Un doigt appuie sur le gel souple de la talonnette" },
      { label: "Toute la journée", alt: "Une femme debout dans sa boutique" },
      { label: "En main", alt: "Une paire de talonnettes Talona dans la paume" },
    ],
    metaDescription: "Kinédoux Talona — talonnettes en silicone souple à glisser dans la chaussure, pour le confort du talon. Livraison offerte, paiement à la porte.",
  },
  "kenidoux-dorma": {
    nameAr: "Kinédoux Dorma",
    category: "Dormir sur le côté",
    cardHeading: "Kinédoux Dorma — coussin entre les genoux",
    cardSubheading: "Un coussin en mousse à mémoire de forme entre les genoux, avec une sangle qui le garde en place quand vous vous retournez.",
    outcome: "Dormir sur le côté, les genoux à l’aise",
    chips: ["Mousse mémoire", "Sangle", "Entre les genoux"],
    painScene: "Vous dormez sur le côté, les genoux se touchent et la jambe du dessus tombe vers l’avant. Vous vous retournez toute la nuit sans trouver la bonne position.",
    whoFor: ["Ceux qui dorment sur le côté", "Ceux qui se retournent souvent la nuit", "En cadeau pour vos parents"],
    howTitle: "Placez-le entre les genoux, fermez la sangle, et dormez",
    finalTitle: "Les genoux à leur place, une nuit plus calme.",
    compareTitle: "Pourquoi choisir Kinédoux Dorma ?",
    scarcityBadge: "Livraison offerte après confirmation · paiement à la porte",
    scarcityShort: free.fr,
    crossSellNote: "",
    offers: offers("fr", [
      { title: "Un coussin", subtitle: "Kinédoux Dorma + sangle + livraison offerte", badge: free.fr },
      { title: "Deux coussins — pour vous et vos parents", subtitle: "Un pour vous, un pour vos parents. Le deuxième à 110 DH au lieu de 169, dans le même colis.", badge: popular.fr },
    ]),
    bonuses: [
      "Mousse à mémoire de forme qui épouse les genoux",
      "Sangle qui le garde en place la nuit",
      "Sur le côté, les genoux ne se touchent plus",
      "Livraison offerte jusqu’à la porte",
    ],
    kitTitle: "Qu’est-ce qui arrive dans votre colis ?",
    kitContents: ["Coussin Kinédoux Dorma avec sa sangle, pour chaque coussin commandé", "Livraison offerte jusqu’à la porte"],
    comparisonOriginal: [
      "Une forme faite pour aller entre les genoux, et une sangle qui la garde en place",
      "Mousse à mémoire de forme qui reprend sa forme",
      "On vous appelle pour confirmer, vous payez à la porte, échange gratuit sous 14 jours",
    ],
    compareMarket: [
      "Un oreiller normal entre les genoux glisse et tombe quand vous vous retournez",
      "Un oreiller de tête, trop grand entre les jambes",
      "Un achat sans appel de confirmation et sans échange",
    ],
    faqExtra: [
      {
        q: "Est-ce qu’il tombe quand je me retourne la nuit ?",
        a: "La sangle se ferme autour de la jambe et garde le coussin en place quand vous vous retournez.",
      },
      {
        q: "Et si je dors sur le dos ?",
        a: "Dorma est fait pour dormir sur le côté. Sur le dos, certains le mettent sous les genoux s’ils s’y sentent bien.",
      },
      {
        q: "Je peux voir la taille avant de payer ?",
        a: "Oui. Vous payez en espèces quand le colis est entre vos mains, et si ça ne vous convient pas, l’échange est gratuit sous 14 jours.",
      },
    ],
    heroHook: {
      title: "Vous dormez sur le côté ? Vos genoux ont besoin de place.",
      body: "Kinédoux Dorma : un coussin en mousse à mémoire de forme entre les genoux, avec une sangle pour qu’il reste en place même quand vous vous retournez.",
    },
    sections: [
      {
        title: "Toute la nuit à se retourner, sans trouver la position",
        body: "Sur le côté, un genou repose sur l’autre et la jambe du dessus tombe. Dorma les sépare avec un coussin souple.",
        bullets: ["Il sépare les genoux", "La jambe du dessus reste en place", "Il vous suit grâce à la sangle"],
      },
      {
        title: "Une mousse à mémoire de forme qui épouse les genoux",
        body: "La mousse s’enfonce un peu sous le genou puis reprend sa forme. La sangle se ferme sur une jambe pour que le coussin ne tombe pas la nuit.",
        bullets: ["Mousse qui suit la forme du genou", "Sangle sur une seule jambe", "Léger, facile à emporter"],
      },
      {
        title: "Mousse, housse et sangle",
        body: "Ce que vous voyez : un coussin en mousse à mémoire de forme, une housse douce et une sangle.",
        bullets: [],
        cards: [
          { title: "Mousse à mémoire de forme", body: "Elle épouse les genoux puis reprend sa forme." },
          { title: "Housse douce", body: "Douce sur la peau." },
          { title: "Sangle", body: "Elle garde le coussin en place quand vous vous retournez." },
        ],
      },
    ],
    steps: [
      { title: "Placez-le entre les genoux", body: "La partie large en haut, les genoux bien installés." },
      { title: "Fermez la sangle", body: "Sur une seule jambe, pour que le coussin reste avec vous quand vous vous retournez." },
      { title: "Dormez sur le côté", body: "Si quelque chose ne va pas, retirez-le." },
    ],
    stepsImageAlt: "Une femme dort sur le côté avec le coussin Kinédoux Dorma entre les genoux",
    scienceImageAlt: "Le coussin Kinédoux Dorma de près : la mousse et la sangle",
    solutionAlt: "Le coussin Kinédoux Dorma de près : la mousse et la sangle",
    kitImageAlt: "Le coussin Kinédoux Dorma et sa sangle",
    gallery: [
      { label: "Le coussin", alt: "Le coussin Kinédoux Dorma et sa sangle, posé sur le lit" },
      { label: "La nuit", alt: "Une femme dort sur le côté avec Dorma entre les genoux" },
      { label: "La mousse", alt: "La mousse et la sangle de Dorma de près" },
      { label: "Sans coussin", alt: "Sur le côté, les genoux qui se touchent" },
      { label: "Le matin", alt: "Un homme assis sur le lit le matin, le coussin Dorma à la main" },
    ],
    metaDescription: "Kinédoux Dorma — coussin en mousse à mémoire de forme entre les genoux, avec sangle, pour dormir sur le côté. Livraison offerte, paiement à la porte.",
  },
} as const;

const EN = {
  "kenidoux-lumba": {
    painScene:
      "Hours in a chair or behind the wheel, and when you stand up the lower back feels heavy. You’re not alone: it happens to many people who work sitting down.",
    whoFor: ["Drivers and people who work sitting down", "People who get tired through the day", "Parents: easy to use"],
    howTitle: "3 simple steps, 10 minutes a day",
    finalTitle: "Your back works with you. Give it real support today.",
    compareTitle: "Why choose Kinédoux over a regular market belt?",
    compareMarket: [
      "Thin material that loosens and loses air",
      "No Darija guide and no follow-up",
      "No clear exchange",
      "One size, uncomfortable",
      "A generic ad, with no follow-up after ordering",
    ],
    stepsImageAlt: "The illustrated Kinédoux guide in Darija — 3 steps",
    kitImageAlt: "In the box: the belt, the pump, the extension and the guide",
    gallery: [
      { alt: "The Kinédoux Lumba air belt and its pump" },
      { alt: "A shopkeeper wearing the Kinédoux Lumba belt, holding the pump" },
      { alt: "Kinédoux Lumba before and after inflating — the air columns rise" },
      { alt: "A woman wearing the Kinédoux Lumba belt in the living room" },
      { alt: "A driver wearing the Kinédoux Lumba belt in the car" },
      { alt: "In the box: the belt, the pump, the extension and the guide" },
      { alt: "The illustrated Kinédoux guide in Darija — 3 steps" },
    ],
    nameAr: "Kinédoux Lumba",
    category: "Lower-back comfort",
    cardHeading: "Kinédoux Lumba — lower-back belt",
    cardSubheading: "Light support after driving, long sitting, or standing. The air columns inflate with a few pumps, while you sit or drive.",
    outcome: "A lighter lower back after driving and long hours sitting",
    chips: ["Sitting or driving", "5 pumps", "70–130 cm"],
    scarcityBadge: "Free delivery after confirmation · pay at the door",
    scarcityShort: free.en,
    crossSellNote: "instead of 499 DH",
    offers: offers("en", [
      { title: "One belt", subtitle: "Lumba + pump + extension + guide + free delivery", badge: free.en },
      { title: "Two belts — for you and your parents", subtitle: "One for you, one for a parent. The second is 350 DH instead of 499, same box.", badge: popular.en },
    ]),
    bonuses: [
      "Hand air pump with a safety valve",
      "Extension for waists from 70 to 130 cm",
      "Kinédoux picture guide in Darija and French for a 10-minute routine",
      "Free delivery to the door + cash on delivery",
    ],
    kitTitle: "What arrives in your box?",
    kitContents: [
      "Kinédoux Lumba air belt",
      "Hand air pump with a safety valve",
      "Extension from 70 to 130 cm",
      "Picture guide in Darija and French",
      "Fast free delivery to the door",
    ],
    heroHook: {
      title: "Long sitting and driving weigh on the lower back. Support can stay simple.",
      body: "Kinédoux Lumba wraps the waist and inflates with a few pumps. Light support while you sit, drive, or work — no electronics.",
    },
    sections: [
      {
        title: "A little lightness at home, at work, and for prayer",
        body: "When the lower back feels heavy, standing up, bending, and even sleep feel harder. Lumba inflates upward in 5 pumps for a steady hold, without blocking movement.",
        bullets: ["Inflates with 5 simple pumps", "Comfortable standing, bending, and resting", "Does not get in the way in the car or at a desk"],
      },
      {
        title: "Vertical air columns: support from the inside, not a squeeze on the stomach",
        body: "Ordinary belts press the stomach. Lumba uses air columns that rise as you inflate, to ease the load on the lower back.",
        bullets: ["Vertical columns for a light stretch", "Inflate gradually: stop at comfort, not at stiffness", "An extension for most waist sizes"],
      },
      {
        title: "Materials chosen to hold the air, and the comfort",
        body: "Each layer has a job: keep the inflation, let the skin breathe, and release the air easily.",
        cards: [
          { title: "Dense TPU layer", body: "Holds the air so the session stays comfortable." },
          { title: "Mesh lining", body: "Kind to the skin in Moroccan weather, under clothes." },
          { title: "Fast valve and pump", body: "Precise inflation, and the air leaves with one press." },
        ],
      },
    ],
    steps: [
      { title: "Fasten the belt", body: "Wrap Lumba around your waist, over or under clothes, at a comfortable fit." },
      { title: "5 pumps", body: "Inflate until you feel a light upward stretch. Stop before it feels hard." },
      { title: "Rest 10–15 minutes", body: "Start short on the first days, then release the air with the valve." },
    ],
    comparisonOriginal: ["Material that holds the air", "Guide in Darija and French", "Free exchange within 14 days", "Extension from 70 to 130 cm", "Follow-up from Casablanca"],
    crossSellPitches: {
      "kenidoux-posta": "Add the air belt for the lower back in the same box",
      "kenidoux-calma": "Add the lower-back belt in the same box",
      "kenidoux-palma": "Add the lower-back belt in the same box",
    },
    metaDescription: "Kinédoux Lumba — air belt for lower-back comfort. Free delivery, confirmation from Casablanca, pay at the door.",
  },
  "kenidoux-posta": {
    painScene: "All day at the screen, the neck and shoulders get heavy without you noticing. By evening, the tiredness shows.",
    whoFor: ["People who work at a computer", "Students", "Anyone who wants good posture without a stiff brace"],
    howTitle: "By day it reminds you, by night the cushion relaxes the neck",
    finalTitle: "Stand tall, comfortable, with nothing showing under your clothes",
    compareTitle: "Why choose Posta over a stiff brace?",
    compareMarket: [
      "Hard straps under the arms",
      "No Darija guide and no follow-up",
      "No clear exchange",
      "No follow-up after ordering",
      "A generic ad, with no follow-up after ordering",
    ],
    nameAr: "Kinédoux Posta",
    category: "Light posture and neck comfort",
    cardHeading: "Kinédoux Posta — posture",
    cardSubheading: "A soft reminder when you slump in front of a screen. Light, with no hard strap.",
    outcome: "A light reminder by day, and neck comfort in the evening",
    chips: ["Quiet vibration", "Neck cushion", "No Bluetooth"],
    scarcityBadge: "Free delivery after confirmation · pay at the door",
    scarcityShort: free.en,
    crossSellNote: "instead of 379 DH",
    offers: offers("en", [
      { title: "One Posta set", subtitle: "Reminder + 14-day plan + free delivery", badge: free.en },
      { title: "Two sets — for you and someone else", subtitle: "For a couple, or for you and a student. The second is 270 DH instead of 379, same box.", badge: popular.en },
    ]),
    bonuses: [
      "Light strap with an angle sensor and a quiet vibration",
      "Neck cushion",
      "14-day plan in Darija and French",
      "USB-C cable — a charge lasts for days",
    ],
    kitTitle: "What arrives in your box?",
    kitContents: [
      "Kinédoux strap with angle sensor and quiet vibration",
      "Kinédoux neck cushion",
      "14-day plan in Darija and French",
      "USB-C charging cable",
      "Fast free delivery to the door",
    ],
    heroHook: {
      title: "Hours on a phone or computer round the shoulders. A hard strap is not the answer.",
      body: "Posta is light: through the day a soft vibration reminds you to sit up.",
    },
    sections: [
      {
        title: "A comfortable posture that stays discreet under clothes",
        body: "A slumped posture changes how the desk feels. Instead of hard straps, Posta stays light and does not cut under the arms.",
        bullets: ["Light and discreet under clothes", "No hard straps under the arms", "For work, study, and photos"],
      },
      {
        title: "A reminder through the day",
        body: "The sensor notices the lean and sends a quiet vibration so you sit up. No Bluetooth, no app.",
        bullets: ["A light vibration when you lean too far", "A 14-day plan, step by step", "One button, no app"],
      },
      {
        title: "Simple every day: no Bluetooth, no app",
        body: "One touch, a battery that lasts days, and soft straps.",
        cards: [
          { title: "Angle sensor", body: "No Bluetooth. One touch, and the battery lasts." },
          { title: "Soft straps", body: "Easy on the shoulders, for most builds." },
          { title: "Simple fit", body: "Sits on the shoulders and adjusts without tools." },
        ],
      },
    ],
    steps: [
      { title: "Turn the sensor on", body: "Place the strap on the shoulders and switch it on with one touch. No app." },
      { title: "A soft reminder", body: "When you slump, a quiet vibration reminds you to sit up." },
      { title: "A few minutes in the evening", body: "Ease the shoulders after a day of screens." },
    ],
    comparisonOriginal: ["Sensor with no Bluetooth and no app", "14-day plan in Darija and French", "Free exchange within 14 days", "Light under clothes", "Follow-up from Casablanca"],
    crossSellPitches: {
      "kenidoux-lumba": "Add lower-back comfort in the same box",
      "kenidoux-calma": "Add Calma for the shoulders after a screen day",
      "kenidoux-palma": "Add the posture pack and neck cushion in the same box",
    },
    metaDescription: "Kinédoux Posta — a light posture reminder. Free delivery in Morocco and cash on delivery.",
  },
  "kenidoux-calma": {
    painScene: "Work, kids and housework leave the shoulders and back tight. And traditional hijama means mess and the worry of marks.",
    whoFor: ["Mothers after a long day", "People who like hijama without cuts", "Before sleep, to unwind"],
    howTitle: "15 minutes before sleep",
    finalTitle: "No cuts, no fire, no mess.",
    compareTitle: "Why choose Calma, with no fire and no cuts?",
    compareMarket: [
      "Traditional hijama uses fire and cuts",
      "No Darija guide and no follow-up",
      "No clear exchange",
      "A fixed cup with no release button",
      "A generic ad, with no follow-up after ordering",
    ],
    nameAr: "Kinédoux Calma",
    category: "Evening ritual",
    cardHeading: "Kinédoux Calma — warm cups, no marks",
    cardSubheading: "Today’s version of cupping: comfortable warmth and gentle suction for shoulders, back, or knee, in 15 minutes, with no fire and no mess.",
    outcome: "Warmth and gentle suction for the shoulders before sleep",
    chips: ["No fire", "15 minutes", "Release button"],
    scarcityBadge: "Add it with Lumba: same box, no extra delivery",
    scarcityShort: "No marks",
    crossSellNote: "instead of 349 DH",
    offers: offers("en", [
      { title: "One Calma device", subtitle: "Device + USB-C cable + free delivery", badge: free.en },
      { title: "Two devices — shoulders or a gift", subtitle: "One for you, one for your parents. The second is 250 DH instead of 349, same box.", badge: popular.en },
      { title: "Full kit (Lumba + Posta + Calma)", subtitle: "Back, posture, and ease in one box — less than buying separately.", badge: kitBadge.en },
    ]),
    bonuses: [
      "Cupping device with gentle warmth",
      "Storage pouch",
      "USB-C charging cable",
      "Kinédoux guide in Darija and French + free delivery",
    ],
    kitTitle: "What arrives in your box?",
    kitContents: [
      "Kinédoux Calma device",
      "Storage pouch",
      "USB-C charging cable",
      "Picture guide in Darija and French",
      "Fast free delivery to the door",
    ],
    heroHook: {
      title: "The shoulders and back of the day… 15 warm minutes at home.",
      body: "In Morocco, people know the comfort of cups. Calma is the current version: no marks, no fire, no mess. Warmth that eases, and gentle suction before sleep.",
    },
    sections: [
      {
        title: "15 minutes before sleep is enough to put the day down",
        body: "After work, sport, or simply to give your parents a warm session at home. Calma starts with one button, a timer, and a release you can press at any time.",
        bullets: ["Automatic timer (up to 20 minutes)", "One-touch release", "A clear gift for parents"],
      },
      {
        title: "Warmth and gentle suction, in one device",
        body: "Instead of a fixed cup that marks the skin, Calma alternates a gentle hold and release, with levels for strength and heat.",
        bullets: ["Several levels of strength and gentle heat", "A rhythm of hold and release", "For the shoulder, the back, or the knee"],
      },
      {
        title: "Clean, careful, and simple for the whole house",
        body: "Soft edges, controlled warmth, and an immediate release before you lift the device off.",
        cards: [
          { title: "Clear cup", body: "Rounded edges that sit on shoulders, back, and legs." },
          { title: "Steady warmth", body: "A stable, comfortable heat, without excess." },
          { title: "Release button", body: "One press stops the suction before you remove the cup." },
        ],
      },
    ],
    steps: [
      { title: "Place it and choose", body: "Set the cup on the shoulder, back, or knee, then choose heat and strength." },
      { title: "One button, then rest", body: "The warm suction starts and stops on its own when the time ends." },
      { title: "Release with one touch", body: "Press to stop the suction, then lift the device off slowly." },
    ],
    comparisonOriginal: ["Solid cup with soft edges", "Controlled gentle heat", "Free exchange within 14 days", "Instant release button", "Follow-up from Casablanca"],
    crossSellPitches: {
      "kenidoux-lumba": "Add the evening cups for the shoulders, in the same box",
      "kenidoux-posta": "Add Calma after a day of screens",
      "kenidoux-palma": "Add the evening cups for the shoulders, in the same box",
    },
    metaDescription: "Kinédoux Calma — warm cups for the evening, no marks and no fire. Free delivery and cash on delivery.",
  },
  "kenidoux-palma": {
    painScene: "Head bent over the phone, shoulders heavy after a day of sitting. You just want hands to knead your neck.",
    whoFor: ["People who work at a screen", "Parents", "Anyone who unwinds sitting or lying down"],
    howTitle: "Put it on, tighten the strap, and relax sitting or lying down",
    finalTitle: "Sitting or lying down. The strap holds it in place.",
    nameAr: "Kinédoux Palma",
    category: "Neck comfort",
    photos: {
      heatTitle: "Warmth on the side that touches the shoulder",
      heatBody: "The inner side warms gently, and you can see the warmth.",
    },
    cardHeading: "Kinédoux Palma — neck and shoulders",
    cardSubheading:
      "It straps onto the neck. The hands knead the shoulders, with warmth on the inner side, while you sit or lie down.",
    outcome: "A neck and shoulder massage while you sit or lie down",
    chips: ["Strap", "Hands", "Warmth"],
    scarcityBadge: "Free delivery after confirmation · pay at the door",
    scarcityShort: free.en,
    crossSellNote: "instead of 287 DH",
    offers: offers("en", [
      { title: "One device", subtitle: "Kinédoux Palma + strap + free delivery", badge: free.en },
      { title: "Two devices — for you and home", subtitle: "One for you, one for the house. The second is 212 DH instead of 287, same box.", badge: popular.en },
    ]),
    bonuses: [
      "Hands that knead the neck and shoulders",
      "A strap so it stays on while you sit or lie down",
      "Warmth on the side that touches the shoulder",
      "Free delivery to the door",
    ],
    kitTitle: "What arrives in your box?",
    kitContents: ["Kinédoux Palma device", "The strap", "Free delivery to the door"],
    heroHook: {
      title: "After the day, the neck and shoulders need a few minutes at home.",
      body: "Kinédoux Palma straps on. The hands knead the neck and shoulders, with visible warmth on the inner side, while you sit or lie down.",
    },
    sections: [
      {
        title: "After a long day, take time to relax",
        body: "Fasten the strap and let the hands work on the neck and shoulders. Stop when you feel rested.",
        bullets: ["The strap holds it", "Hands knead the neck and shoulders", "Sitting in the living room or lying down"],
      },
      {
        title: "Kneading hands, and warmth on the shoulder",
        body: "The hands knead the neck and shoulders, and the strap holds the device. The warmth shows on the side that touches the shoulder.",
        bullets: ["Hands on the neck and shoulders", "Warmth on the inner side", "A strap so it stays put"],
      },
      {
        title: "Fabric, hands, and a strap",
        body: "What you see: a fabric cover, soft hands that knead, and a strap on the neck.",
        bullets: [],
        cards: [
          { title: "Fabric", body: "The body that sits on the shoulder." },
          { title: "Soft hands", body: "They knead the neck and shoulders." },
          { title: "Strap and warmth", body: "The strap holds it. The inner side has visible warmth." },
        ],
      },
    ],
    steps: [
      { title: "Fasten the strap", body: "Set Palma on the neck and tighten the strap so it stays." },
      { title: "Let the hands work", body: "They knead the neck and shoulders. The warmth is on the side that touches the shoulder." },
      { title: "Stop when you feel rested", body: "Sitting or lying down. If something feels wrong, stop." },
    ],
    stepsImageAlt: "Kinédoux Palma strapped on the neck, at rest",
    scienceImageAlt: "Kinédoux Palma on the neck: the massage hand, strap, and full device",
    solutionAlt: "Kinédoux Palma on the neck: the massage hand, strap, and full device",
    kitImageAlt: "The Palma massage hands, fabric cover, and strap",
    crossSellPitches: {
      "kenidoux-lumba": "Add the neck and shoulder massage in the same box",
      "kenidoux-posta": "Add the neck and shoulder massage in the same box",
      "kenidoux-calma": "Add the neck and shoulder massage in the same box",
    },
    gallery: [
      { label: "The device", alt: "The green Kinédoux Palma device and its strap" },
      { label: "On the neck", alt: "Kinédoux Palma strapped on the neck and shoulder" },
      { label: "At home", alt: "A woman sitting with Palma on her neck" },
      { label: "At rest", alt: "Kinédoux Palma on the neck while lying down" },
      { label: "The hands", alt: "The massage hands, fabric, and strap" },
      { label: "The warmth", alt: "The inner side of Palma, with warmth on the shoulder" },
    ],
    metaDescription:
      "Kinédoux Palma — neck and shoulder massage with a strap, hands, and warmth. Free delivery, pay at the door.",
  },
  "kenidoux-talona": {
    nameAr: "Kinédoux Talona",
    category: "Heel comfort in your shoes",
    cardHeading: "Kinédoux Talona — silicone gel heel cups",
    cardSubheading: "Two soft silicone heel cups that slip into your shoes. Every step feels softer on the heel, standing or walking.",
    outcome: "A more comfortable heel when you stand and walk all day",
    chips: ["Soft silicone", "Fits any shoe", "Hidden"],
    painScene: "A whole day standing at work. By evening the heel feels heavy with every step, and there's still the walk home.",
    whoFor: ["People who stand all day at work", "People who walk a lot", "A gift for your parents"],
    howTitle: "Slip it into the shoe, and wear it as usual",
    finalTitle: "A softer step for the heel, in your own shoes.",
    compareTitle: "Why choose Kinédoux Talona?",
    scarcityBadge: "Free delivery after confirmation · pay cash at the door",
    scarcityShort: free.en,
    crossSellNote: "",
    offers: offers("en", [
      { title: "One pair", subtitle: "Two Talona heel cups + free delivery", badge: free.en },
      { title: "Two pairs — for you and home", subtitle: "One pair for you, one for someone at home. The second for 70 DH instead of 129, in the same box.", badge: popular.en },
    ]),
    bonuses: [
      "Soft silicone that squishes under the heel with every step",
      "Slips into sneakers and work shoes",
      "Hidden from the outside",
      "Free delivery to your door",
    ],
    kitTitle: "What arrives in your box?",
    kitContents: ["Two heel cups (left and right) per pair you order", "Free delivery to your door"],
    comparisonOriginal: [
      "Goes in the shoes you already own",
      "Soft gel under the heel, and a rim that holds the heel from behind",
      "We call to confirm, you pay at the door, free exchange within 14 days",
    ],
    compareMarket: [
      "New, expensive shoes instead of the ones you're used to",
      "A thin insole with no rim for the heel",
      "Buying with no confirmation call and no exchange",
    ],
    faqExtra: [
      {
        q: "Will it fit my shoe size?",
        a: "Tell us your shoe size on the confirmation call, and we check with you before we ship. If it doesn't fit, the exchange is free within 14 days.",
      },
      {
        q: "Does it fit in sneakers and work shoes?",
        a: "Yes, in sneakers, work shoes and closed shoes. If the shoe is very tight, try a slightly wider pair.",
      },
      {
        q: "How do I wash them?",
        a: "With water and soap, then let them dry in the shade before putting them back in the shoe.",
      },
    ],
    honestyExtra: "If you have diabetes, a wound on the foot, or a circulation problem in the legs, ask a doctor before using the heel cups.",
    heroHook: {
      title: "Standing all day? Your heel deserves a little softness.",
      body: "Kinédoux Talona: two soft silicone heel cups that go inside your shoes, so every step is softer on the heel.",
    },
    sections: [
      {
        title: "You work on your feet, and your heel pays for it",
        body: "In the shop, the kitchen, the classroom or on the street, your heel carries your weight all day. Talona adds a soft layer between the heel and the shoe.",
        bullets: ["In the shoes you already own", "Soft under the heel", "Hidden from the outside"],
      },
      {
        title: "Soft gel that squishes under the heel",
        body: "The silicone squishes when you step down and returns to its shape when you lift your foot. The back rim wraps the heel so the cup stays in place.",
        bullets: ["Soft centre under the heel", "Rim that wraps the heel", "Honeycomb base that grips the shoe"],
      },
      {
        title: "Silicone, rim and a base that grips",
        body: "What you see: a translucent silicone heel cup, soft in the centre, with a rim that wraps the heel.",
        bullets: [],
        cards: [
          { title: "Soft silicone", body: "It squishes under the heel as you walk." },
          { title: "Back rim", body: "It wraps the heel so it doesn't slip." },
          { title: "Honeycomb base", body: "It grips the inside of the shoe." },
        ],
      },
    ],
    steps: [
      { title: "Put it in the shoe", body: "Slide the heel cup all the way back, rim facing the back." },
      { title: "Put your shoe on as usual", body: "Your heel rests on the gel. If the shoe feels tight, try a slightly wider shoe." },
      { title: "Wear it all day", body: "At work, on the way or at home. If anything feels wrong, take it out." },
    ],
    stepsImageAlt: "A hand slipping a Kinédoux Talona heel cup into a white sneaker",
    scienceImageAlt: "A finger pressing the soft gel of a Talona heel cup",
    solutionAlt: "A finger pressing the soft gel of a Talona heel cup",
    kitImageAlt: "Two Kinédoux Talona heel cups in translucent silicone",
    gallery: [
      { label: "The pair", alt: "Two Kinédoux Talona heel cups in translucent silicone" },
      { label: "In the shoe", alt: "A hand slipping a Talona heel cup into a white sneaker" },
      { label: "The gel", alt: "A finger pressing the soft gel of the heel cup" },
      { label: "All day", alt: "A woman standing in her shop" },
      { label: "In hand", alt: "A pair of Talona heel cups in an open palm" },
    ],
    metaDescription: "Kinédoux Talona — soft silicone heel cups that slip into your shoes for heel comfort. Free delivery, pay at the door.",
  },
  "kenidoux-dorma": {
    nameAr: "Kinédoux Dorma",
    category: "Side-sleeping comfort",
    cardHeading: "Kinédoux Dorma — knee pillow for side sleepers",
    cardSubheading: "A memory foam pillow between the knees, with a strap that keeps it in place when you turn over.",
    outcome: "Sleep on your side with your knees at ease",
    chips: ["Memory foam", "Strap", "Between the knees"],
    painScene: "You sleep on your side, your knees press together and the top leg falls forward. You turn all night and never find the right position.",
    whoFor: ["Side sleepers", "People who turn a lot at night", "A gift for your parents"],
    howTitle: "Put it between your knees, close the strap, and sleep",
    finalTitle: "Knees in place, a calmer night.",
    compareTitle: "Why choose Kinédoux Dorma?",
    scarcityBadge: "Free delivery after confirmation · pay cash at the door",
    scarcityShort: free.en,
    crossSellNote: "",
    offers: offers("en", [
      { title: "One pillow", subtitle: "Kinédoux Dorma + strap + free delivery", badge: free.en },
      { title: "Two pillows — for you and your parents", subtitle: "One for you, one for your parents. The second for 110 DH instead of 169, in the same box.", badge: popular.en },
    ]),
    bonuses: [
      "Memory foam that takes the shape of your knees",
      "A strap that keeps it in place at night",
      "On your side, your knees no longer press together",
      "Free delivery to your door",
    ],
    kitTitle: "What arrives in your box?",
    kitContents: ["Kinédoux Dorma pillow with its strap, for each pillow you order", "Free delivery to your door"],
    comparisonOriginal: [
      "A shape made to sit between the knees, and a strap that keeps it in place",
      "Memory foam that returns to its shape",
      "We call to confirm, you pay at the door, free exchange within 14 days",
    ],
    compareMarket: [
      "A normal pillow between the knees slips and falls when you turn over",
      "A head pillow, too big between the legs",
      "Buying with no confirmation call and no exchange",
    ],
    faqExtra: [
      {
        q: "Does it fall off when I turn over at night?",
        a: "The strap closes around your leg and keeps the pillow in place when you turn over.",
      },
      {
        q: "What if I sleep on my back?",
        a: "Dorma is made for side sleeping. On your back, some people put it under their knees if that feels good.",
      },
      {
        q: "Can I see the size before I pay?",
        a: "Yes. You pay cash when the parcel is in your hands, and if it doesn't suit you, the exchange is free within 14 days.",
      },
    ],
    heroHook: {
      title: "Sleep on your side? Your knees need some room.",
      body: "Kinédoux Dorma: a memory foam pillow between the knees, with a strap so it stays in place even when you turn over.",
    },
    sections: [
      {
        title: "Turning all night, never finding the position",
        body: "On your side, one knee rests on the other and the top leg falls. Dorma keeps them apart with a soft pillow.",
        bullets: ["It keeps the knees apart", "The top leg stays in place", "The strap keeps it with you"],
      },
      {
        title: "Memory foam that takes the shape of your knees",
        body: "The foam sinks a little under the knee, then returns to its shape. The strap closes on one leg so the pillow doesn't fall off at night.",
        bullets: ["Foam that follows the knee", "Strap on one leg", "Light and easy to carry"],
      },
      {
        title: "Foam, cover and strap",
        body: "What you see: a memory foam pillow, a soft cover and a strap.",
        bullets: [],
        cards: [
          { title: "Memory foam", body: "It takes the shape of the knees, then returns to its own." },
          { title: "Soft cover", body: "Soft on the skin." },
          { title: "Strap", body: "It keeps the pillow in place when you turn over." },
        ],
      },
    ],
    steps: [
      { title: "Put it between your knees", body: "Wide side up, knees comfortably in place." },
      { title: "Close the strap", body: "On one leg only, so the pillow stays with you when you turn over." },
      { title: "Sleep on your side", body: "If anything feels wrong, take it off." },
    ],
    stepsImageAlt: "A woman sleeping on her side with the Kinédoux Dorma pillow between her knees",
    scienceImageAlt: "The Kinédoux Dorma pillow up close: the foam and the strap",
    solutionAlt: "The Kinédoux Dorma pillow up close: the foam and the strap",
    kitImageAlt: "The Kinédoux Dorma pillow and its strap",
    gallery: [
      { label: "The pillow", alt: "The Kinédoux Dorma pillow and its strap, on the bed" },
      { label: "At night", alt: "A woman sleeping on her side with Dorma between her knees" },
      { label: "The foam", alt: "Dorma's foam and strap up close" },
      { label: "Without it", alt: "On the side, knees pressing together" },
      { label: "Morning", alt: "A man sitting on the bed in the morning, holding the Dorma pillow" },
    ],
    metaDescription: "Kinédoux Dorma — memory foam knee pillow with a strap, for side sleepers. Free delivery, pay at the door.",
  },
} as const;

export function localizeProduct(product: Product, locale: Locale): Product {
  if (locale === "ar") return product;
  const patch = (locale === "fr" ? FR : EN)[product.slug as ProductSlug];
  const merged = deepMerge(product, patch);
  const labels = uiCopy(locale).gallery;
  // Only remap shared 4-slot gallery labels. Custom longer galleries keep their own labels.
  merged.gallery =
    product.gallery.length === labels.length
      ? product.gallery.map((image, index) => ({
          ...image,
          label: labels[index] ?? image.label,
        }))
      : merged.gallery;
  return merged;
}

export function localizeProducts(locale: Locale): Product[] {
  return PRODUCTS.map((product) => localizeProduct(product, locale));
}
