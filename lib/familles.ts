import type { NomScene } from "@/lib/medias";
import type { Lettre } from "@/lib/madamoon";
import { MAISON } from "@/lib/madamoon";

/*
 * Les pages transversales du catalogue : un style, une matière, un détail.
 *
 * Elles ne sont pas des coupes : la dentelle traverse les sirènes comme
 * les trapèzes. Chacune a donc sa propre adresse — /styles/boheme,
 * /matieres/dentelle, /details/bustier — et sa mise en page
 * (« PageFamille »).
 *
 * En ligne depuis le 26 novembre 2026 : les deux pages relues par la
 * maison, la bohème et la dentelle, recopiées à la lettre du projet V8.
 * Le bustier les a rejointes le 27 novembre, relu lui aussi. Les autres
 * suivront, une fois relues à leur tour.
 *
 * Rien n'y est inventé : une robe n'est rangée dans une page que si sa
 * fiche le dit (sa ligne, son regard, ses morphologies).
 */

export type Famille = "styles" | "matieres" | "details";

/* Le contenu d'une page : ses robes, ses deux colonnes, la robe d'à
 * côté, les silhouettes, les questions, la fin. */
export type Style = {
  robes: { titre: string; liste: { slug: string; texte: string }[] };
  /* Deux paragraphes côte à côte. */
  colonnes: { titre: string; texte: string }[];
  /* Une robe d'une autre coupe, en écho. */
  echo?: { titre: string; texte: string; robe: string; voir: string };
  pourQui: { titre: string; texte: string; toutes: string };
  questions: { titre: string; liste: { q: string; r: string }[]; toutes: string };
  fin: { titre: string; texte: string };
  voirLaCoupe: string;
};

export type PageFamille = {
  famille: Famille;
  slug: string;
  /* Le titre affiché, celui de l'onglet et celui du balisage. */
  titre: string;
  /* La balise de description, 158 signes au plus. */
  description: string;
  /* La légende rouge posée au-dessus du titre. */
  note: string;
  /* La phrase d'ouverture : l'expression, et la réponse directe. */
  chapo: string;
  /* La coupe qui porte le mieux ce style, pour le second bouton. */
  coupe?: { ancre: string; label: string };
  /* Le premier rang du fil d'Ariane, quand la page ne descend pas des
   * robes : la grande taille descend des morphologies. */
  ariane?: { nom: string; adresse: string };
  /* Les morphologies, d'après les fiches des robes montrées : en premier,
   * puis à essayer. */
  morphos: { premieres: Lettre[]; secondes: Lettre[] };
  /* Le film du premier écran, sur ordinateur, quand la page a le sien.
   * Sans lui, c'est la première robe de la page qui l'ouvre. « alt » dit
   * ce que montre l'image, sans nommer de robe : ce film n'est pas celui
   * d'un modèle du catalogue. */
  film?: { src: string; affiche: NomScene; alt: string };
  /* « pourQui » est facultatif : le bustier n'a pas de section sur les
   * morphologies, à la demande de la maison (27 nov. 2026) — la poitrine
   * et bien d'autres paramètres comptent plus que la lettre. */
  style: Omit<Style, "pourQui"> & { pourQui?: Style["pourQui"] };
};

export const FAMILLES: Record<Famille, { segment: string; label: string }> = {
  styles: { segment: "styles", label: "Styles" },
  matieres: { segment: "matieres", label: "Matières" },
  details: { segment: "details", label: "Détails" },
};

const ADRESSE = MAISON.adresse;

export const PAGES_FAMILLES: PageFamille[] = [
  /* ————————————————————————————————————————————— bohème ————— */
  {
    famille: "styles",
    slug: "boheme",
    titre: "Robe de mariée bohème à Paris",
    description:
      "Robe de mariée bohème à Paris : mousseline, dentelle florale, manches légères. Hélène, Murielle, Calla, Mathilda et Mitra, au showroom MADAMOON, Paris 10e.",
    note: "Souple, légère, champêtre",
    chapo:
      "Une robe de mariée bohème ne se pose pas : elle respire. Une mousseline qui suit vos pas, une dentelle florale, des manches si légères qu'on les devine à peine. Chez MADAMOON, cet esprit bohème chic s'essaie en toute intimité, dans notre showroom du 10ᵉ, à Paris.",
    coupe: { ancre: "fluide", label: "Voir les robes fluides" },
    morphos: { premieres: ["O", "V", "H", "8", "X"], secondes: ["A"] },
    style: {
      voirLaCoupe: "Voir les robes fluides",
      robes: {
        titre: "Nos robes de mariée bohèmes",
        liste: [
          {
            slug: "helene",
            texte:
              "Un corset de dentelle semé de petites perles et de fleurs en relief, puis une jupe en mousseline, délicate et légère. Le bohème chic, dans ce qu'il a de plus lumineux.",
          },
          {
            slug: "murielle",
            texte:
              "Dentelle florale et mousseline, décolleté en V, manches illusion, une fente qui libère le pas : la robe de mariée bohème en dentelle, signée Monica Loretti.",
          },
          {
            slug: "calla",
            texte:
              "Un tulle très souple et la délicate dentelle Highclare, un décolleté arrondi, un corsage structuré façon corset : une allure douce et aérienne, légère et naturelle.",
          },
          {
            slug: "mathilda",
            texte:
              "Fluide et romantique, pensée pour la femme enceinte : des manches courtes, une silhouette douce, élégante et intemporelle, chez Monica Loretti.",
          },
          {
            slug: "mitra",
            texte:
              "Une trapèze à taille basse, une dentelle Cassie appliquée à la main et de délicats rubans de velours : un look à la fois féerique et élégant.",
          },
        ],
      },
      colonnes: [
        {
          titre: "Ce qui fait le bohème",
          texte:
            "Tout ce qui bouge, tout ce qui respire : une dentelle florale, des manches légères ou transparentes, une traîne courte — ou pas de traîne du tout —, une coiffure souple. Votre robe doit pouvoir marcher dans l'herbe, et danser pieds nus.",
        },
        {
          titre: "Bohème chic ou champêtre ?",
          texte:
            "Un même esprit, deux décors. Une robe de mariée champêtre accompagne un mariage à la campagne, dans un jardin ou une grange : de la mousseline, de la dentelle, rien qui pèse. Le bohème chic y ajoute la tenue d'un corsage travaillé, comme celui d'Hélène, et se prête aussi bien à une cérémonie en ville.",
        },
        {
          titre: "En dentelle, dos nu, manches légères",
          texte:
            "Vous l'imaginez en dentelle ? Murielle est une robe de mariée bohème en dentelle, florale, transparente aux manches. Vous pensez au dos ? Hélène et Murielle se découvrent aussi de dos, sur leurs pages. Aux manches ? Mathilda les porte courtes. Quant à l'allure hippie chic avec une robe bohème, cela repose surtout sur le choix des accessoires, et le style de votre mise en beauté.",
        },
        {
          titre: "Bohème, mais pas négligé",
          texte:
            "Fluide et bohème, votre robe reste une robe de mariée : c'est son corsage travaillé qui lui donne sa tenue et son éclat. Le bohème est un style, jamais une absence de finition — et comme chacune de nos robes, la vôtre est confectionnée à vos mesures, retouches comprises.",
        },
      ],
      echo: {
        titre: "Une touche vintage",
        texte:
          "Envie d'un bohème aux accents vintage ? Calla, de Watters Designs, est notre bohème vintage : un tulle très souple, la délicate dentelle Highclare, un décolleté arrondi et un corsage structuré façon corset.",
        robe: "calla",
        voir: "Voir Calla",
      },
      pourQui: {
        titre: "À qui elle va",
        texte:
          "La coupe fluide est notre premier conseil pour les morphologies en O, en V, en H, en 8 et en X, et mérite l'essai pour une morphologie en A. Hélène, Murielle, Calla, Mathilda et Mitra vont à toutes les morphologies. Et parce que chaque robe est réalisée à vos mesures, la robe bohème grande taille n'est pas un rayon à part : c'est la vôtre.",
        toutes: "Toutes les morphologies",
      },
      questions: {
        titre: "Les questions",
        liste: [
          {
            q: "Une robe fluide convient-elle à un mariage bohème ?",
            r: "C'est la plus naturelle. Une jupe en mousseline, une dentelle florale, des manches légères : tout y est. Hélène a d'ailleurs été imaginée pour la mariée « qui préfère dire OUI dans un look bohème chic ».",
          },
          {
            q: "Quelle robe de mariée pour un mariage champêtre ?",
            r: "Une robe qui bouge et qui ne pèse rien : mousseline, dentelle florale, pas de longue traîne. Hélène et Murielle ont cet esprit ; pour un mariage champêtre chic, le corsage perlé d'Hélène fait toute la différence.",
          },
          {
            q: "Une robe bohème convient-elle à un mariage civil ?",
            r: "Oui, et d'autant mieux qu'elle est légère. Pour la mairie, pensez aussi à une robe courte en crêpe comme Elin, imaginée pour une cérémonie civile ; la robe bohème, elle, sera celle de la fête.",
          },
          {
            q: "Quelle robe pour un mariage champêtre, et à quel prix ?",
            r: "Une robe pour mariage champêtre est d'abord une robe légère, comme Hélène ou Murielle. Son prix dépend du modèle choisi : chaque robe est confectionnée à vos mesures, à partir de 1 500 €, retouches comprises. Une robe bohème pas chère, au sens du prêt-à-porter, n'est donc pas ce que nous proposons ; une robe faite pour vous, oui.",
          },
          {
            q: "Quelle robe bohème pour un mariage en hiver, ou sur le thème nature ?",
            r: "Pour un mariage hivernal, privilégiez une robe de mariée bohème à manches longues, en dentelle de Chantilly ou en crêpe, éventuellement accompagnée d'une cape, d'un boléro ou d'une étole pour apporter une touche de chaleur et d'élégance.",
          },
          {
            q: "Existe-t-il une robe bohème rose, fleurie ou mi-longue ?",
            r: "Nos robes bohèmes sont aujourd'hui longues, et blanches ou ivoire : pas de rose ni de vert sauge dans nos collections actuelles, la couleur se confie au bouquet. Fleurie, en revanche, oui, par la dentelle florale et les fleurs en relief. Bustier ou col en V : cela se décide à l'essayage.",
          },
          {
            q: "Enceinte ou ronde, puis-je porter une robe de mariée bohème ?",
            r: "Bien sûr. Mathilda, chez Monica Loretti, est pensée pour la grossesse. Et pour une femme ronde comme pour toute mariée, la règle est la même : la robe est réalisée à vos mesures, avec les éventuelles personnalisations nécessaires pour sublimer votre morphologie.",
          },
          {
            q: "Où essayer une robe de mariée bohème à Paris ?",
            r: `Au showroom MADAMOON, ${ADRESSE}, dans le 10ᵉ arrondissement, sur rendez-vous. Le showroom est privatisé pour vous pendant une heure : le temps d'essayer plusieurs robes fluides, et de comparer les matières du bout des doigts.`,
          },
        ],
        toutes: "Tous les guides",
      },
      fin: {
        titre: "Essayer une robe bohème en showroom",
        texte: `${ADRESSE}, Paris 10ᵉ, sur rendez-vous.`,
      },
    },
  },

  /* ————————————————————————————————————————————— dentelle ————— */
  {
    famille: "matieres",
    slug: "dentelle",
    titre: "Robe de mariée en dentelle à Paris",
    description:
      "Robe de mariée en dentelle à Paris : Chantilly, Alençon, Caterina. Oksana, Summer, Uma, Seraphina… à essayer au showroom MADAMOON, Paris 10e.",
    note: "Chantilly, Alençon, Caterina",
    chapo:
      "De la plus fine Chantilly à la dentelle brodée à la main, aucune matière n'habille autant de nos robes. Votre robe de mariée en dentelle peut être une sirène comme Oksana ou Summer, une trapèze comme Charlotte, une princesse comme Seraphina : toutes s'essaient au showroom du 10ᵉ, à Paris, et se confectionnent à vos mesures.",
    morphos: { premieres: ["O", "A", "V", "H", "8", "X"], secondes: [] },
    /* Pas de film : celui du 18 novembre 2026, généré, a été retiré à la
     * demande de Mouna (25 nov.) — la dentelle y paraissait retouchée.
     * La page s'ouvre sur la photographie d'Oksana. */
    style: {
      voirLaCoupe: "Toutes les robes",
      robes: {
        titre: "Nos robes de mariée en dentelle",
        liste: [
          { slug: "oksana", texte: "Une sirène en dentelle de Chantilly, au corset basque en pointe. La dentelle dans ce qu'elle a de plus français." },
          { slug: "summer", texte: "Une sirène en dentelle d'Alençon, décolleté en V et longue traîne : toute la beauté de la dentelle française, sur une silhouette féminine." },
          { slug: "uma", texte: "Une sirène en dentelle au dos illusion, signée Watters Designs. Ici, la dentelle habille le dos autant que le devant." },
          { slug: "pendant", texte: "Une trapèze en dentelle, col bateau et manches longues : la robe de mariée en dentelle à manches longues par excellence." },
          { slug: "montana", texte: "Une sirène en satin mat, des manches longues en dentelle, un dos illusion. La dentelle en touche précieuse, sur une matière unie." },
          { slug: "seraphina", texte: "Une princesse en dentelle brodée, dos nu et manches longues, chez Olya Mak." },
          { slug: "murielle", texte: "Dentelle florale, décolleté plongeant, manches illusion et fente : la dentelle version bohème, chez Monica Loretti." },
          { slug: "charlotte", texte: "Une robe bustier en dentelle Caterina, décolleté en cœur et corset en taille basque : le rêve de la mariée romantique. Elle existe aussi dans une version plus couvrante." },
          { slug: "aster", texte: "Dentelle de Chantilly, satin et manches amovibles, sur une silhouette trapèze à la taille naturelle." },
        ],
      },
      colonnes: [
        {
          titre: "Les dentelles du catalogue",
          texte:
            "Robe, mariée, dentelle : l'accord est si ancien qu'on en oublie combien les dentelles diffèrent. La Chantilly d'Oksana, de Charlize, de Shiloh et d'Aster ; l'Alençon de Summer ; la Caterina de Charlotte et de Clover ; la Highclare de Calla ; la Cassie de Mitra ; la dentelle florale d'Hélène et de Murielle ; la dentelle brodée de Seraphina. Chaque robe porte la sienne, et sa page vous la nomme.",
        },
        {
          titre: "Dentelle et manches longues",
          texte:
            "La robe de mariée en dentelle à manches longues, qui habille les bras sans les cacher, se décline en trapèze avec Pendant, en sirène avec Montana, en princesse avec Seraphina, en col montant avec Chastity. Aster, elle, porte des manches amovibles en dentelle : avec pour la cérémonie, sans pour la fête.",
        },
        {
          titre: "Dentelle et bustier",
          texte:
            "Le bustier en dentelle, c'est Charlotte, décolleté en cœur et corset en taille basque ; ou Oksana, au corset basque en pointe. Vous préférez une robe de mariée bustier en dentelle plus couvrante ? Charlotte existe aussi sans son décolleté plongeant.",
        },
        {
          titre: "Dentelle, satin et crêpe",
          texte:
            "La robe de mariée satin et dentelle unit deux matières : Charlize et Sheridan en satin mat et Chantilly, Montana en satin mat et manches de dentelle, Shiloh en Chantilly sur une jupe en crêpe. La dentelle n'y est plus toute la robe : elle en devient le détail.",
        },
      ],
      echo: {
        titre: "Avec une cape en dentelle",
        texte:
          "Sheridan, de Casablanca Bridal, est une sirène en satin mat et dentelle qui arrive avec sa cape assortie. En tulle souple et avec une petite touche de dentelle, elle est drapée sur l'épaule et tombe jusqu'au sol avec la traîne. La cape de mariée en dentelle se porte pour la cérémonie, et se retire pour la fête. Une très belle alternative au voile de mariée.",
        robe: "sheridan",
        voir: "Voir Sheridan",
      },
      pourQui: {
        titre: "À qui elle va",
        texte:
          "La dentelle ne choisit pas de morphologie : c'est la coupe qui décide. Pendant, Aster, Charlotte, Murielle et Seraphina vont à toutes les morphologies ; les sirènes en dentelle — Uma, Summer et Montana — d'abord aux morphologies en V, en H, en 8 et en X.",
        toutes: "Toutes les morphologies",
      },
      questions: {
        titre: "Les questions",
        liste: [
          {
            q: "Quelle dentelle pour une robe de mariée ?",
            r: "La Chantilly est fine et légère, l'Alençon plus dessinée, la dentelle brodée ou florale plus présente. Le mieux est encore de les toucher : au showroom, vous les comparez du bout des doigts.",
          },
          {
            q: "Une robe de mariée en dentelle convient-elle à un mariage en hiver ?",
            r: "Oui, surtout avec des manches longues : Pendant, Montana, Seraphina et Chastity en portent, et Aster a des manches amovibles. Une dentelle doublée tient chaud sans peser.",
          },
          {
            q: "Dentelle ou satin ?",
            r: "La dentelle habille et dessine ; le satin tient et éclaire. Beaucoup de robes refusent de choisir : Charlize, Sheridan et Montana associent satin mat et dentelle. C'est l'essayage qui tranche, jamais la règle.",
          },
          {
            q: "Robe de mariée en dentelle blanche ou ivoire ?",
            r: "Les deux existent, et la dentelle change de caractère avec la couleur : plus graphique en blanc, plus douce en ivoire. Les coloris de chaque modèle se découvrent au showroom, à la lumière du jour — c'est là, et non sur un écran, que l'on décide de se marier en blanc ou en ivoire.",
          },
          {
            q: "Où essayer une robe de mariée en dentelle à Paris ?",
            r: `Au showroom MADAMOON, ${ADRESSE}, Paris 10ᵉ, sur rendez-vous, pendant une heure privatisée pour vous. La robe choisie est ensuite confectionnée à vos mesures.`,
          },
          {
            q: "Dentelle brodée, broderie anglaise, dentelle sur tulle ou sur soie : quelle différence ?",
            r: "La broderie est un fil posé sur un tulle ou un tissu : on la voit sur Seraphina, brodée à la main, et sur le haut de Maribel. La broderie anglaise, ajourée, ne fait pas partie de notre sélection. La dentelle, elle, se pose sur un tulle couleur chair pour l'effet illusion, sur un satin ou une soie pour la tenue.",
          },
          {
            q: "Une dentelle scintillante, à paillettes ou à strass, cela existe ?",
            r: "Oui : Fancy, toute de « dentelle florale scintillante », est notre dentelle brillante, sublimée par de petites perles délicates.",
          },
          {
            q: "Quel est le prix d'une robe de mariée en dentelle ?",
            r: "À partir de 1 500 €, tous types de dentelle confondus, et à partir de 1 900 € pour les dentelles françaises, confection sur mesure comprise. Une fleur brodée à la main ne sera jamais « pas cher » ; elle est, en revanche, faite pour vous. Pour un mariage civil, pensez à une dentelle légère, à bretelles fines.",
          },
          {
            q: "Dentelle de Calais, crochet : les trouve-t-on chez MADAMOON ?",
            r: "Le crochet, non. Quant aux dentelles, nos robes nomment la Chantilly, l'Alençon, la Caterina et la Highclare — pas la dentelle de Calais-Caudry.",
          },
        ],
        toutes: "Tous les guides",
      },
      fin: {
        titre: "Essayer une robe en dentelle en showroom",
        texte: `${ADRESSE}, Paris 10ᵉ, sur rendez-vous.`,
      },
    },
  },

  /* ————————————————————————————————————————————— bustier ————— */
  {
    famille: "details",
    slug: "bustier",
    titre: "Robe de mariée bustier à Paris",
    description:
      "Robe de mariée bustier à Paris : décolleté cœur, corset, bretelles amovibles. Sheridan, Finell, Fortune, Charlotte… au showroom MADAMOON, Paris 10e.",
    note: "Le buste dessiné, les épaules libres",
    chapo:
      "Une robe de mariée bustier tient sans bretelles : tout repose sur le corsage, baleiné ou structuré, qui dessine le buste et marque la taille. Décolleté cœur, droit ou en V, sur une sirène, une princesse ou une trapèze — parfois avec de fines bretelles amovibles, pour changer d'allure au fil de la journée. Toutes s'essaient au showroom MADAMOON, dans le 10ᵉ, à Paris.",
    /* Pas de morphologies ici : voir « pourQui », plus bas. */
    morphos: { premieres: [], secondes: [] },
    style: {
      voirLaCoupe: "Toutes les robes",
      robes: {
        titre: "Nos robes de mariée bustier",
        liste: [
          {
            slug: "sheridan",
            texte:
              "Une sirène sans bretelles au décolleté cœur pointu, en satin mat et dentelle florale, avec sa cape assortie pour la cérémonie.",
          },
          {
            slug: "finell",
            texte:
              "Un bustier cœur en satin, sculpté, sur une jupe trapèze : « un décolleté inoubliable ».",
          },
          {
            slug: "fortune",
            texte:
              "Notre robe de mariée bustier trapèze, en crêpe stretch et organza satin : élégante, intemporelle.",
          },
          {
            slug: "charlotte",
            texte:
              "Une robe bustier au décolleté en cœur, corset en taille basque et dentelle Caterina. Le rêve de la mariée romantique, en princesse ou en trapèze.",
          },
          {
            slug: "guinevere",
            texte:
              "Une princesse bustier en jacquard floral : un corset au décolleté cœur plongeant et pointu, une taille basque, une longue traîne — et des poches.",
          },
          {
            slug: "hayes",
            texte:
              "Un bustier à l'encolure cœur revisitée, aux lignes épurées, en satin mat et dentelle, sur une jupe princesse ou trapèze.",
          },
          {
            slug: "oksana",
            texte:
              "Une sirène en dentelle de Chantilly, corset basque en pointe et décolleté cœur pointu. Ses bretelles perlées sont amovibles : elle se porte aussi en bustier.",
          },
          {
            slug: "sienna",
            texte:
              "Un bustier au décolleté en cœur subtilement revisité et une jupe ample en dentelle, en princesse ou en trapèze.",
          },
          {
            slug: "meredith",
            texte:
              "Décolleté en cœur et dentelle en relief : une sirène féminine et romantique, qui sublime le buste.",
          },
        ],
      },
      colonnes: [
        {
          titre: "Bustier, corset, décolleté cœur : les mots",
          texte:
            "Le bustier, c'est la robe sans bretelles. Le corset, le corsage structuré qui la tient : baleiné, lacé, ou à taille basque en pointe, comme sur Oksana et Guinevere. Le décolleté cœur dessine deux arrondis sur le buste ; le décolleté droit, celui d'Enid ou de Nirali, coupe net.",
        },
        {
          titre: "Comment tient une robe de mariée bustier ?",
          texte:
            "Par le corsage et non par les épaules : des baleines, une doublure ajustée, parfois un laçage dans le dos. C'est pourquoi la confection à vos mesures compte plus encore sur un bustier que sur une robe à manches — et pourquoi, au dernier essayage, nous vous demandons de lever les bras, et de danser.",
        },
        {
          titre: "Bretelles amovibles : deux robes en une",
          texte:
            "Plusieurs de nos robes se portent avec ou sans bretelles : Oksana, Addison et Tessa ont des bretelles amovibles. De fines bretelles pour la cérémonie, un bustier pour la soirée — sans changer de robe.",
        },
        {
          titre: "Col carré, col en V, col en cœur, épaules dénudées",
          texte:
            "Le bustier ne vous tente pas ? Regardez nos autres encolures : le col carré de Dolores, de Clover et de River ; les épaules dénudées, ou décolleté Bardot, de Hera, Dove, Kensington et Trinity ; le col montant de Chastity. Pensez aussi au col en V, qui dessine une pointe sur le décolleté, et au col en cœur, les arrondis du bustier portés cette fois avec des bretelles ou des manches.",
        },
      ],
      echo: {
        titre: "Le col carré, l'autre géométrie",
        texte:
          "Pour un décolleté net sans bustier, Dolores — tulle, dentelle et perles — porte une encolure carrée qui flatte le buste, et un dos transparent en dentelle, orné de boutons. Trapèze ou princesse, elle s'essaie volontiers aux côtés de nos robes bustier.",
        robe: "dolores",
        voir: "Voir Dolores",
      },
      /* Pas de section « À qui elle va » : il n'y a pas de notion de
       * morphologie sur le bustier (Mouna, 27 nov. 2026). */
      questions: {
        titre: "Les questions",
        liste: [
          {
            q: "Une robe de mariée bustier tient-elle toute la journée ?",
            r: "Oui, dès lors qu'elle est faite à vos mesures : c'est le corsage qui la tient. Chaque robe est confectionnée selon vos mensurations, puis ajustée aux retouches, et l'essayage final vérifie l'aisance — lever les bras, s'asseoir, danser.",
          },
          {
            q: "Quelle lingerie sous une robe de mariée bustier ?",
            r: "Un corsage structuré se porte souvent sans soutien-gorge.",
          },
          {
            q: "Une robe bustier a-t-elle toujours un corset ?",
            r: "Un corsage qui tient, toujours — baleiné, doublé, parfois lacé. On parle de corset quand il est structuré, comme sur Guinevere ou Oksana. Les robes dont le corset fait tout le style — lacé, transparent, perlé, avec ou sans bretelles — ont leur propre page.",
          },
          {
            q: "Quelle robe bustier pour un mariage, et quel décolleté ?",
            r: "Pour un mariage, la robe bustier se choisit par son décolleté. Le bustier cœur dessine deux arrondis sur le buste ; le bustier droit trace une ligne horizontale, nette ; le bustier en pointe creuse le cœur en V, au milieu du décolleté. Blanche ou ivoire ? Les coloris de chaque modèle se découvrent au showroom.",
          },
          {
            q: "Où essayer une robe de mariée bustier à Paris ?",
            r: `Au showroom MADAMOON, ${ADRESSE}, dans le 10ᵉ arrondissement, sur rendez-vous. Le showroom est privatisé pour vous pendant une heure : le temps de comparer un décolleté cœur, un décolleté droit et un col carré.`,
          },
          {
            q: "Quelle robe bustier pour un mariage civil ?",
            r: "Pour un mariage civil, c'est le style de la robe qui doit s'accorder au moment, bien plus que son encolure. Bustier en cœur, droit, rond ou asymétrique : le décolleté apporte peu ; une robe simple, à l'allure juste pour la mairie, fait l'essentiel. Le reste se décide à l'essayage.",
          },
          {
            q: "Bustier à strass, en dentelle, drapé ou brodé : lequel choisir ?",
            r: "Strass et paillettes : Carrie. Haut en dentelle : Fancy. Bustier drapé : Milan, drapée au buste. Brodé : Maribel. Brillant ou fleuri, porté avec un voile, blanc ou ivoire : tout cela s'essaie au showroom.",
          },
          {
            q: "Une robe bustier convient-elle à toutes les silhouettes ?",
            r: "Grande taille ou petite, femme ronde ou mince : un bustier tient par sa coupe, et la vôtre est faite à vos mesures.",
          },
          {
            q: "Existe-t-il un bustier à col montant, mao ou cache-cœur ?",
            r: "Un bustier, par définition, n'a pas de col. Encolure américaine, col mao, col roulé, col officier, cache-cœur croisé : aucun ne figure dans notre sélection.",
          },
        ],
        toutes: "Tous les guides",
      },
      fin: {
        titre: "Essayer une robe de mariée bustier en showroom",
        texte: `${ADRESSE}, Paris 10ᵉ, sur rendez-vous.`,
      },
    },
  },
];

export const pagesDe = (famille: Famille) => PAGES_FAMILLES.filter((p) => p.famille === famille);

export const pageFamille = (famille: Famille, slug: string) =>
  PAGES_FAMILLES.find((p) => p.famille === famille && p.slug === slug);

export const adresseFamille = (p: PageFamille) => `/${FAMILLES[p.famille].segment}/${p.slug}`;
