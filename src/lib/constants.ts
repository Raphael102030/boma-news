/** Rubriques de BomaNews (cahier des charges, section 7). */
export const CATEGORIES = [
  { id: "actualites", label: "Actualités de la ville" },
  { id: "annonces", label: "Annonces officielles" },
  { id: "radio", label: "Radio" },
  { id: "eglise", label: "Église" },
  { id: "comedie", label: "Comédie" },
  { id: "musique", label: "Musique" },
  { id: "commerce", label: "Commerce" },
  { id: "evenements", label: "Événements" },
  { id: "autres", label: "Autres" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const MIN_INTERESTS = 3;
export const MIN_PASSWORD_LENGTH = 8;

/**
 * Zones de Boma proposées à l’inscription.
 * À remplacer par la liste officielle des quartiers (gérée plus tard
 * depuis l’admin, rubrique « Villes »).
 */
export const QUARTIERS = ["Kalamu", "Nzadi", "Kabondo"] as const;
