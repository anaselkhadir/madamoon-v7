import { MAISON } from "@/lib/madamoon";

/*
 * Les guides : des articles qui répondent à une question qu'une future
 * mariée tape dans un moteur, sous /guides/. Rien n'y est inventé.
 *
 * En ligne depuis le 27 novembre 2026 : les deux guides relus par la
 * maison, le prix et l'essayage, recopiés à la lettre du projet V8. Deux
 * de leurs liens sont adaptés, vers des pages qui ne sont pas encore en
 * ligne : la question du prix dans la FAQ mène à la FAQ elle-même, et le
 * lien vers le guide des délais attend ce guide.
 */

export type Article = {
  /* L'adresse, sous /guides/. */
  slug: string;
  /* La balise de description, taillée pour Google : 158 signes au plus. */
  description: string;
  /* La phrase d'ouverture, sous le titre. */
  chapo: string;
  /* « ordonnee » numérote la liste : seulement quand l'ordre est vrai. */
  sections: { titre: string; texte: string[]; liste?: string[]; ordonnee?: boolean }[];
  /* Trois ou quatre lignes, pour qui ne lit pas tout. */
  aRetenir: string[];
  /* Les pages du site qui prolongent la réponse. */
  liens: { href: string; label: string }[];
};

export type Guide = Article & {
  /* Le titre de la page (onglet, H1, balisage). */
  titre: string;
  /* La question telle qu'on la tape, et sa réponse courte, en tête. */
  q: string;
  r: string;
  /* Un chiffre à poser en grand dans le cercle du premier chapitre, sur
   * ordinateur : le prix de départ, pour le guide des prix. Décoratif —
   * il redit ce que le texte écrit déjà. Sans lui, une photographie. */
  chiffre?: { avant: string; valeur: string; apres: string };
};

export const GUIDES: Guide[] = [
  {
    slug: "prix-robe-de-mariee-paris",
    chiffre: { avant: "À partir de", valeur: MAISON.prixDepart.replace(/\s*€$/, ""), apres: "euros" },
    titre: "Prix d'une robe de mariée à Paris",
    q: "Combien coûte une robe de mariée à Paris ?",
    r: `Chez MADAMOON, les prix commencent à partir de ${MAISON.prixDepart} pour une confection sur mesure, retouches comprises. Le prix d'une robe de mariée dépend de la maison, de la matière et du travail de confection ; nous vous le donnons au showroom, modèle par modèle.`,
    description:
      "Prix d'une robe de mariée à Paris : à partir de 1 500 € sur mesure, retouches comprises, chez MADAMOON. Ce que le prix comprend, et ce qui le fait varier.",
    chapo:
      "« Combien coûte une robe de mariée ? » C'est la première question que l'on nous pose, et elle mérite une réponse claire plutôt qu'une promesse de robe de mariée pas chère. Ce que le prix comprend chez MADAMOON, ce qui le fait varier d'un modèle à l'autre, la façon dont se passe le paiement : tout est dit ici, simplement.",
    sections: [
      {
        titre: "Ce que le prix comprend",
        texte: [
          `La robe que vous choisissez au showroom est réalisée à l'atelier, selon vos mensurations, à partir de ${MAISON.prixDepart}. Les retouches sont comprises : nos couturières ajustent votre robe jusqu'au dernier essayage.`,
          "L'essayage, lui, ne se paie pas : sur rendez-vous, le showroom est privatisé pour vous pendant une heure, et vous y venez accompagnée de qui vous voulez.",
        ],
      },
      {
        titre: "Ce qui fait varier le prix d'une robe de mariée",
        texte: [
          "Trois choses, pour l'essentiel. La matière, d'abord : une dentelle de Chantilly ou d'Alençon, un satin de soie, un crêpe, un tulle brodé n'appellent pas le même travail. La maison, ensuite : Watters Designs, Casablanca Bridal, Olya Mak et Monica Loretti ont chacune leur gamme. Le modèle, enfin : un corset perlé à la main, une très grande traîne, des manches amovibles ou une surjupe détachable se retrouvent dans le prix de la confection.",
        ],
      },
      {
        titre: "Comment se passe le paiement",
        texte: [
          "Vous versez un acompte le jour de la prise de vos mensurations, au moment où la confection est lancée. Le solde se règle au moment du retrait de la robe de mariée, après retouches. Le montant de l'acompte et les moyens de paiement vous sont précisés au showroom.",
        ],
      },
      {
        titre: "Quand réserver, pour tenir le budget et les délais",
        texte: [
          "Prévoyez idéalement votre premier essayage neuf mois à un an avant la date du mariage : c'est le temps que demandent la confection à vos mesures, les essayages et les retouches. Si le temps vous manque, dites-le nous : nous trouvons presque toujours une solution.",
        ],
      },
      {
        titre: "Pas cher, location, outlet : les mots que l'on tape",
        texte: [
          "« Robe de mariée pas cher Paris », « location robe de mariée Paris », « outlet », « déstockage », « abordable », « petit prix » : ces recherches mènent souvent jusqu'ici. Nous proposons une robe sur mesure, à partir de 1 500 €, retouches comprises. Quel prix pour quelle robe ? Celui qui vous est donné au showroom, modèle par modèle. Un prix moyen ? Autour de 2 500 €.",
        ],
      },
    ],
    aRetenir: [
      `À partir de ${MAISON.prixDepart}, confection sur mesure, retouches comprises.`,
      "Le prix dépend de la matière, de la maison et du modèle ; il vous est donné au showroom.",
      "Acompte à la prise des mensurations, solde au retrait de la robe, après retouches.",
      "Aucune vente en ligne : tout commence par l'essayage privé.",
    ],
    liens: [
      { href: "/rendez-vous", label: "Prendre rendez-vous pour un essayage" },
      { href: "/robes", label: "Toutes les robes de mariée" },
      { href: "/faq", label: "La fourchette de prix, dans la FAQ" },
      { href: "/showroom", label: "Le showroom, Paris 10e" },
    ],
  },
  {
    slug: "essayage-robe-de-mariee",
    titre: "Comment se passe un essayage de robe de mariée",
    q: "Comment se passe un essayage de robe de mariée ?",
    r: "Chez MADAMOON, sur rendez-vous : le showroom est privatisé pour vous pendant une heure. Vous venez sans maquillage, accompagnée de deux personnes (ou plus), vous essayez les robes qui correspondent à votre goût, à votre morphologie et à l'esprit de votre mariage. Et quand votre choix est fait, nous prenons vos mensurations pour lancer la confection de votre robe de mariée.",
    description:
      "Comment se passe un essayage de robe de mariée : rendez-vous, showroom privatisé une heure, quoi apporter, qui emmener. MADAMOON, Paris 10e.",
    chapo:
      "Tout commence au premier essayage, et c'est souvent le moment que l'on redoute un peu : combien de robes, avec qui, dans quelle tenue ? Au showroom MADAMOON, il se déroule ainsi, de la prise de rendez-vous à l'instant où nous prenons vos mesures.",
    sections: [
      {
        titre: "Avant : prendre rendez-vous",
        texte: [
          "Notre showroom reçoit uniquement sur rendez-vous, parce qu'il est privatisé pour chaque mariée. Le rendez-vous se prend en ligne, en quelques clics, ou par téléphone, idéalement huit mois à un an avant le mariage. D'ici là, repérez quelques coupes et quelques-unes de nos robes qui vous plaisent : le rendez-vous n'en sera que plus efficace.",
        ],
      },
      {
        titre: "Le jour : une heure, le showroom pour vous",
        texte: [
          "Dès votre arrivée, le showroom est à vous pendant une heure, aux côtés de quelqu'un qui connaît chaque robe. Vous essayez, vous comparez, vous prenez votre temps. Pour préserver les robes, nous vous demandons de venir sans maquillage — nous sommes certaines que vous êtes belle au naturel.",
        ],
      },
      {
        titre: "Quoi apporter à son premier essayage",
        texte: [
          "Trois choses aident vraiment, sans rien avoir d'obligatoire :",
        ],
        liste: [
          "Des chaussures à la hauteur de talon que vous envisagez, pour juger la longueur et le tombé.",
          "Une lingerie couleur chair et sans coutures, qui ne marque pas sous une sirène ou un satin.",
          "Quelques images des robes qui vous plaisent, les nôtres ou celles d'ailleurs.",
        ],
      },
      {
        titre: "Qui emmener",
        texte: [
          "Celles dont l'avis compte vraiment pour vous, et qui vous aident à y voir clair : une mère, une sœur, une amie qui vous connaît bien. Le showroom étant privatisé, vos proches sont les bienvenus tout au long de l'essayage. Trop d'avis finissent par brouiller le vôtre : quelques personnes suffisent.",
        ],
      },
      {
        titre: "Combien de robes essayer",
        texte: [
          "Il n'y a pas de bon nombre. Quelques robes bien choisies, dans des coupes différentes — une sirène, une princesse, une fluide —, valent mieux qu'une longue série : en une heure, on comprend vite ce qui vous va, et l'essayage est là pour vous mener jusqu'à celle dans laquelle vous vous reconnaissez.",
        ],
      },
      {
        titre: "Après : les mensurations, puis deux autres essayages",
        texte: [
          "Si votre choix est fait, nous prenons vos mensurations le jour même pour lancer la confection à l'atelier, et vous versez un acompte. Vous reviendrez essayer la robe lorsqu'elle sera prête, puis une dernière fois après les retouches, faites sur place. Si vous hésitez entre plusieurs robes, un nouveau rendez-vous vous permet de réessayer vos finalistes — en gardant un œil sur le calendrier.",
        ],
      },
    ],
    aRetenir: [
      "Sur rendez-vous, showroom privatisé une heure, accompagnée si vous le souhaitez.",
      "Venez sans maquillage ; apportez talons, lingerie chair et quelques images.",
      "Quelques robes dans des coupes différentes, plutôt qu'une longue série.",
      "Votre choix fait : mensurations le jour même, puis deux essayages.",
    ],
    liens: [
      { href: "/rendez-vous", label: "Prendre rendez-vous" },
      { href: "/showroom", label: "Le showroom, Paris 10e" },
      { href: "/coupes", label: "Les coupes à comparer" },
    ],
  },
];

export const guideParSlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
