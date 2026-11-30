/**
 * ⚠️ DONNÉES D’EXEMPLE — à remplacer par l’API.
 * Les chiffres sont volontairement modestes : sur BomaNews, les statistiques
 * ne doivent jamais être gonflées (cahier des charges, section 8).
 */
import type { CategoryId } from "./constants";
import { normalize } from "./format";

export type PublicationType = "article" | "annonce" | "video" | "direct";

export type Liens = { facebook?: string; youtube?: string; whatsapp?: string; site?: string };

export type Prestataire = {
  slug: string;
  nom: string;
  categorie: CategoryId;
  verifie: boolean;
  description: string;
  abonnes: number;
  liens: Liens;
};

export type Commentaire = { id: string; auteur: string; texte: string };

export type Publication = {
  id: string;
  titre: string;
  texte: string;
  categorie: CategoryId;
  type: PublicationType;
  auteur: string; // slug du prestataire
  depuis: string; // ex. « il y a 2 h » (à calculer depuis une date réelle)
  vues?: number;
  likes: number;
  dureeVideo?: string;
  lienExterne?: { label: string; url: string };
  commentaires: Commentaire[];
};

export const PRESTATAIRES: Prestataire[] = [
  {
    slug: "mairie-de-boma",
    nom: "Mairie de Boma",
    categorie: "annonces",
    verifie: true,
    description: "Communication officielle de la ville : annonces, avis à la population et événements.",
    abonnes: 1240,
    liens: { facebook: "https://www.facebook.com/", site: "https://example.org" },
  },
  {
    slug: "radio-boma-fm",
    nom: "Radio Boma FM",
    categorie: "radio",
    verifie: true,
    description: "Journal, programmes et émissions en direct depuis Boma.",
    abonnes: 860,
    liens: {
      facebook: "https://www.facebook.com/",
      youtube: "https://www.youtube.com/",
      whatsapp: "https://wa.me/",
      site: "https://example.org",
    },
  },
  {
    slug: "comedie-boma",
    nom: "Comédie Boma",
    categorie: "comedie",
    verifie: true,
    description: "Les sketchs et l’humour de Boma, chaque semaine.",
    abonnes: 540,
    liens: { youtube: "https://www.youtube.com/", facebook: "https://www.facebook.com/" },
  },
  {
    slug: "eglise-vie-nouvelle",
    nom: "Église Vie Nouvelle",
    categorie: "eglise",
    verifie: true,
    description: "Cultes, séminaires et activités de l’église.",
    abonnes: 210,
    liens: { whatsapp: "https://wa.me/" },
  },
  {
    slug: "boutique-espoir",
    nom: "Boutique Espoir",
    categorie: "commerce",
    verifie: false,
    description: "Produits du quotidien et promotions au marché central.",
    abonnes: 95,
    liens: { whatsapp: "https://wa.me/" },
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "travaux-avenue-du-port",
    titre: "Mairie de Boma : travaux sur l’avenue du Port",
    texte:
      "Des travaux sont en cours sur l’avenue du Port. La circulation peut être perturbée : merci de prévoir un itinéraire alternatif et de respecter la signalisation.",
    categorie: "annonces",
    type: "annonce",
    auteur: "mairie-de-boma",
    depuis: "il y a 2 h",
    likes: 48,
    commentaires: [],
  },
  {
    id: "journal-de-midi",
    titre: "Le journal de midi en direct",
    texte: "Retrouvez toute l’actualité de Boma, en direct sur Radio Boma FM.",
    categorie: "radio",
    type: "direct",
    auteur: "radio-boma-fm",
    depuis: "en ce moment",
    vues: 214,
    likes: 31,
    dureeVideo: "En direct",
    commentaires: [],
  },
  {
    id: "sketch-de-la-semaine",
    titre: "Nouveau sketch de la semaine",
    texte: "Le sketch complet est sur notre chaîne.",
    categorie: "comedie",
    type: "video",
    auteur: "comedie-boma",
    depuis: "il y a 6 h",
    vues: 380,
    likes: 64,
    dureeVideo: "2:00",
    lienExterne: { label: "Voir sur YouTube", url: "https://www.youtube.com/" },
    commentaires: [
      { id: "c1", auteur: "Patrick M.", texte: "Très bien fait, bravo." },
      { id: "c2", auteur: "Chantal B.", texte: "À partager à toute la ville." },
    ],
  },
  {
    id: "promotion-marche-central",
    titre: "Promotion au marché central",
    texte: "Des prix réduits cette semaine sur plusieurs produits du quotidien. Passez nous voir au marché central.",
    categorie: "commerce",
    type: "article",
    auteur: "boutique-espoir",
    depuis: "il y a 5 h",
    vues: 320,
    likes: 12,
    commentaires: [],
  },
  {
    id: "arrivage-mode-video",
    titre: "Vidéo : Nouveaux arrivages au magasin",
    texte: "Découvrez en images la collection de cette semaine disponible dès aujourd'hui chez Boutique Espoir.",
    categorie: "commerce",
    type: "video",
    auteur: "boutique-espoir",
    depuis: "il y a 1 j",
    vues: 890,
    likes: 74,
    dureeVideo: "1:45",
    lienExterne: { label: "Voir sur YouTube", url: "https://www.youtube.com/" },
    commentaires: [],
  },
  {
    id: "flash-promo-riz",
    titre: "Grande braderie du samedi : -20% sur tout le rayon alimentaire",
    texte: "Réduction exceptionnelle ce samedi sur nos sacs de riz, huiles végétales et produits de première nécessité.",
    categorie: "annonces",
    type: "annonce",
    auteur: "boutique-espoir",
    depuis: "il y a 3 h",
    vues: 540,
    likes: 38,
    commentaires: [],
  },
  {
    id: "journee-portes-ouvertes-boma",
    titre: "Événement : Journée portes ouvertes & tombola",
    texte: "Participez à notre grande journée festive ce samedi dès 10h au marché central de Boma. Nombreux lots à gagner !",
    categorie: "evenements",
    type: "annonce",
    auteur: "boutique-espoir",
    depuis: "il y a 2 j",
    vues: 1250,
    likes: 112,
    commentaires: [],
  },
  {
    id: "catalogue-whatsapp-boutique",
    titre: "Lien : Commander en direct sur notre boutique WhatsApp",
    texte: "Consultez notre catalogue complet d'articles avec livraison express à domicile partout à Boma.",
    categorie: "commerce",
    type: "article",
    auteur: "boutique-espoir",
    depuis: "il y a 4 j",
    vues: 670,
    likes: 56,
    lienExterne: { label: "Commander sur WhatsApp", url: "https://wa.me/243000000000" },
    commentaires: [],
  },
  {
    id: "seminaire-7-14",
    titre: "Séminaire du 7 au 14",
    texte: "Une semaine de rencontres et d’enseignements ouverte à tous. Entrée libre.",
    categorie: "eglise",
    type: "annonce",
    auteur: "eglise-vie-nouvelle",
    depuis: "hier",
    likes: 27,
    commentaires: [],
  },
  {
    id: "journal-du-matin",
    titre: "Journal du matin",
    texte: "Le résumé de l’actualité de Boma pour bien démarrer la journée.",
    categorie: "radio",
    type: "video",
    auteur: "radio-boma-fm",
    depuis: "hier",
    vues: 160,
    likes: 19,
    dureeVideo: "2:00",
    commentaires: [],
  },
  {
    id: "programme-de-la-semaine",
    titre: "Programme de la semaine",
    texte: "Tous les rendez-vous de Radio Boma FM, du lundi au dimanche.",
    categorie: "radio",
    type: "annonce",
    auteur: "radio-boma-fm",
    depuis: "il y a 2 j",
    likes: 22,
    commentaires: [],
  },
];

/* ---------------------------- accès aux données ---------------------------- */

export const getPrestataire = (slug: string) => PRESTATAIRES.find((p) => p.slug === slug);
export const getPublication = (id: string) => PUBLICATIONS.find((p) => p.id === id);
export const publicationsDe = (slug: string) => PUBLICATIONS.filter((p) => p.auteur === slug);

export function listPublications(opts: { q?: string; cat?: CategoryId; actualites?: boolean } = {}) {
  const q = opts.q ? normalize(opts.q.trim()) : "";
  return PUBLICATIONS.filter((p) => {
    if (opts.cat && p.categorie !== opts.cat) return false;
    if (opts.actualites && p.categorie !== "actualites" && p.categorie !== "annonces") return false;
    if (q) {
      const nom = getPrestataire(p.auteur)?.nom ?? "";
      if (!normalize(`${p.titre} ${p.texte} ${nom}`).includes(q)) return false;
    }
    return true;
  });
}

/** Recherche de prestataires (nom + description), insensible aux accents. */
export function searchPrestataires(opts: { q?: string; cat?: CategoryId } = {}) {
  const q = opts.q ? normalize(opts.q.trim()) : "";
  return PRESTATAIRES.filter((p) => {
    if (opts.cat && p.categorie !== opts.cat) return false;
    if (q && !normalize(`${p.nom} ${p.description}`).includes(q)) return false;
    return true;
  });
}

export const countByCategory = (id: CategoryId) =>
  PUBLICATIONS.filter((p) => p.categorie === id).length;

/**
 * Profil de l’habitant connecté (exemple).
 * `prestataire` = slug de l’organisation qu’il gère. Mettre `undefined` pour tester
 * le parcours « Devenir prestataire » depuis la page Moi.
 */
export const CURRENT_USER: { nom: string; quartier: string; suivis: string[]; prestataire?: string } = {
  nom: "Marie K.",
  quartier: "Kalamu",
  suivis: ["mairie-de-boma", "radio-boma-fm"],
  prestataire: "boutique-espoir",
};

/* ------------------------------ espace prestataire ----------------------------- */

export type Brouillon = {
  id: string;
  titre: string;
  texte: string;
  categorie: CategoryId;
  type: PublicationType;
  auteur: string; // slug
  modifie: string;
};

/** Brouillons (jamais visibles dans le fil). */
export const BROUILLONS: Brouillon[] = [
  {
    id: "brouillon-arrivage",
    titre: "Arrivage de produits frais",
    texte: "Nouvel arrivage cette semaine au marché central : légumes, fruits et produits locaux.",
    categorie: "commerce",
    type: "article",
    auteur: "boutique-espoir",
    modifie: "modifié hier",
  },
  {
    id: "brouillon-video-promo",
    titre: "Visite guidée des rayons en vidéo",
    texte: "Présentation vidéo de nos meilleures affaires du mois.",
    categorie: "commerce",
    type: "video",
    auteur: "boutique-espoir",
    modifie: "modifié il y a 3 j",
  },
  {
    id: "brouillon-event-noel",
    titre: "Fête de fin d'année et tombola",
    texte: "Grand tirage au sort pour les fêtes.",
    categorie: "evenements",
    type: "annonce",
    auteur: "boutique-espoir",
    modifie: "modifié il y a 5 j",
  },
];

export const getCurrentPrestataire = () =>
  CURRENT_USER.prestataire ? getPrestataire(CURRENT_USER.prestataire) : undefined;
export const brouillonsDe = (slug: string) => BROUILLONS.filter((b) => b.auteur === slug);
export const getBrouillon = (id: string) => BROUILLONS.find((b) => b.id === id);

/* ------------------ abonnements & modèle économique (PDF BomaNews) ----------------- */

export type DureeAbonnement = "1_jour" | "1_semaine" | "2_semaines" | "3_semaines" | "1_mois";
export type OperateurMobile = "M-Pesa" | "Orange Money" | "Airtel Money";

export type FormuleInfo = {
  id: DureeAbonnement;
  label: string;
  dureeJours: number;
  prixCDF: number;
  prixUSD: number;
  description: string;
  economie?: string;
  populaire?: boolean;
};

export const FORMULES_ABONNEMENT: FormuleInfo[] = [
  {
    id: "1_jour",
    label: "1 jour",
    dureeJours: 1,
    prixCDF: 2500,
    prixUSD: 1,
    description: "Idéal pour une annonce urgente, une vente flash ou un événement d'un soir.",
  },
  {
    id: "1_semaine",
    label: "1 semaine",
    dureeJours: 7,
    prixCDF: 12000,
    prixUSD: 5,
    description: "Parfait pour un séminaire d'église, un concert ou une promotion hebdomadaire.",
  },
  {
    id: "2_semaines",
    label: "2 semaines",
    dureeJours: 14,
    prixCDF: 20000,
    prixUSD: 8,
    description: "La formule recommandée pour une visibilité continue à Boma.",
    economie: "-15%",
    populaire: true,
  },
  {
    id: "3_semaines",
    label: "3 semaines",
    dureeJours: 21,
    prixCDF: 28000,
    prixUSD: 11,
    description: "Pour les campagnes de moyen terme, commerces et radios locales.",
    economie: "-25%",
  },
  {
    id: "1_mois",
    label: "1 mois",
    dureeJours: 30,
    prixCDF: 35000,
    prixUSD: 14,
    description: "Le tarif par jour le plus avantageux pour une présence permanente.",
    economie: "-35%",
  },
];

export type AbonnementPrestataire = {
  actif: boolean;
  formule: DureeAbonnement;
  expireLe: string;
  joursRestants: number;
  operateur: OperateurMobile;
  palierVideo: "standard" | "etendu"; // 2 min par défaut (cahier des charges)
};

export const ABONNEMENT_CURRENT: AbonnementPrestataire = {
  actif: true,
  formule: "2_semaines",
  expireLe: "28 novembre 2026",
  joursRestants: 14,
  operateur: "M-Pesa",
  palierVideo: "standard",
};

export type ClicsPlateforme = {
  whatsapp: number;
  facebook: number;
  youtube: number;
  site: number;
};

export type StatsPrestataire = {
  vuesTotales: number;
  partagesTotaux: number;
  clicsLiensTotal: number;
  clicsParPlateforme: ClicsPlateforme;
  nouveauxAbonnes7j: number;
  tauxEngagement: string;
};

export const getStatsPrestataire = (slug: string): StatsPrestataire => {
  const pubs = publicationsDe(slug);
  const vues = pubs.reduce((sum, p) => sum + (p.vues ?? 0), 0) + 120;
  const likes = pubs.reduce((sum, p) => sum + p.likes, 0);
  const partages = Math.round(likes * 1.4);
  const clicsWhatsapp = 46;
  const clicsFacebook = 28;
  const clicsYoutube = 15;
  const clicsSite = 9;
  const clicsTotal = clicsWhatsapp + clicsFacebook + clicsYoutube + clicsSite;

  return {
    vuesTotales: vues,
    partagesTotaux: partages,
    clicsLiensTotal: clicsTotal,
    clicsParPlateforme: {
      whatsapp: clicsWhatsapp,
      facebook: clicsFacebook,
      youtube: clicsYoutube,
      site: clicsSite,
    },
    nouveauxAbonnes7j: 12,
    tauxEngagement: "8.4%",
  };
};

/* ------------------------------- notifications ------------------------------ */

export type NotificationType = "direct" | "annonce" | "publication" | "commentaire" | "systeme";

export type NotificationItem = {
  id: string;
  type: NotificationType;
  titre: string;
  texte: string;
  depuis: string; // à calculer depuis une date réelle
  recent: boolean; // true = « Récentes », false = « Plus tôt »
  lu: boolean;
  href: string;
};

export const NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    type: "direct",
    titre: "Radio Boma FM est en direct",
    texte: "Le journal de midi vient de commencer.",
    depuis: "en ce moment",
    recent: true,
    lu: false,
    href: "/publication/journal-de-midi",
  },
  {
    id: "n2",
    type: "annonce",
    titre: "Nouvelle annonce de la Mairie de Boma",
    texte: "Travaux sur l’avenue du Port : prévoyez un itinéraire alternatif.",
    depuis: "il y a 2 h",
    recent: true,
    lu: false,
    href: "/publication/travaux-avenue-du-port",
  },
  {
    id: "n3",
    type: "commentaire",
    titre: "Chantal B. a commenté une vidéo que vous suivez",
    texte: "« À partager à toute la ville. »",
    depuis: "il y a 5 h",
    recent: true,
    lu: false,
    href: "/publication/sketch-de-la-semaine",
  },
  {
    id: "n4",
    type: "publication",
    titre: "Radio Boma FM a publié une vidéo",
    texte: "Journal du matin",
    depuis: "hier",
    recent: false,
    lu: true,
    href: "/publication/journal-du-matin",
  },
  {
    id: "n5",
    type: "publication",
    titre: "Radio Boma FM a publié une annonce",
    texte: "Programme de la semaine",
    depuis: "il y a 2 j",
    recent: false,
    lu: true,
    href: "/publication/programme-de-la-semaine",
  },
  {
    id: "n6",
    type: "systeme",
    titre: "Bienvenue sur BomaNews",
    texte: "Suivez la mairie, une radio ou une église pour ne rien manquer.",
    depuis: "il y a 3 j",
    recent: false,
    lu: true,
    href: "/suivis",
  },
];

/** Ids des notifications non lues à l’ouverture (l’état « lu » local s’y ajoute côté client). */
export const idsNotificationsNonLues = () => NOTIFICATIONS.filter((n) => !n.lu).map((n) => n.id);
