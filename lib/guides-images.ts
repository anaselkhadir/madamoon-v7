import { SCENES, vues, type Media, type NomScene } from "@/lib/medias";

/*
 * Les photographies des guides, sur ordinateur.
 *
 * La première ouvre la page ; les suivantes accompagnent les chapitres,
 * dans l'ordre, et reviennent au début quand le guide est plus long que
 * la liste. Ce sont des images d'ambiance, déjà présentes sur le site :
 * elles n'illustrent pas une robe précise, et la page ne les décrit pas.
 * Un guide absent de la table prend la liste par défaut.
 */

export type ImageGuide = { media: Media; dossier: "scenes" | "robes"; position?: string };

const sc = (cle: NomScene, position?: string): ImageGuide => ({ media: SCENES[cle], dossier: "scenes", position });

/* La photographie d'une robe, si elle existe : une robe sans image ne
 * laisse pas de trou, la liste se referme. */
const ro = (slug: string, vue = 1, position?: string): ImageGuide | undefined => {
  const media = vues(slug)[vue - 1];
  return media ? { media, dossier: "robes", position } : undefined;
};

const PAR_DEFAUT = [sc("hero-affiche", "center 30%"), sc("dentelle"), sc("sur-mesure"), sc("showroom-film"), sc("lumiere")];

const TABLE: Record<string, (ImageGuide | undefined)[]> = {
  "prix-robe-de-mariee-paris": [sc("hero-affiche", "center 30%"), sc("dentelle"), sc("showroom-film"), sc("sur-mesure"), sc("lumiere")],
  "essayage-robe-de-mariee": [sc("choix-guidee", "center 25%"), sc("salon-accueil"), sc("showroom-film"), sc("choix-libre", "center 20%"), sc("sur-mesure")],
};

export function imagesGuide(slug: string): ImageGuide[] {
  const liste = (TABLE[slug] ?? PAR_DEFAUT).filter((x): x is ImageGuide => Boolean(x));
  return liste.length > 0 ? liste : PAR_DEFAUT;
}
