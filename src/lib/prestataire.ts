/* eslint-disable @typescript-eslint/no-unused-vars */
import type { ActionResult } from "./auth";
import type { CategoryId } from "./constants";
import type { Liens, PublicationType } from "./mock-data";

/** Simule un appel réseau tant que l’API n’est pas branchée. */
const wait = (ms = 900) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const PUBLICATION_TYPES: { id: PublicationType; label: string; description: string }[] = [
  { id: "article", label: "Article", description: "Une actualité ou une information." },
  { id: "annonce", label: "Annonce", description: "Un avis, un communiqué, un événement." },
  { id: "video", label: "Vidéo", description: "Une vidéo, avec le lien vers votre chaîne." },
  { id: "direct", label: "Direct", description: "Un direct en cours ou programmé." },
];

export function isValidUrl(value: string) {
  try {
    const { protocol } = new URL(value.trim());
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

/** Libellé du bouton externe d’une publication vidéo, selon le site du lien. */
export function lienExterneDepuis(url: string) {
  let host = "";
  try {
    host = new URL(url.trim()).hostname;
  } catch {
    /* lien invalide : libellé générique */
  }
  const label = /youtube\.com|youtu\.be/.test(host)
    ? "Voir sur YouTube"
    : /facebook\.com|fb\.watch/.test(host)
      ? "Voir sur Facebook"
      : "Voir la vidéo";
  return { label, url: url.trim() };
}

/* ------------------------------------------------------------------ */
/* À brancher sur l’API / la base de données (une fonction = un appel) */
/* ------------------------------------------------------------------ */

export type DemandePayload = {
  nom: string;
  categorie: CategoryId;
  description: string;
  responsable: string;
  telephone: string;
  email?: string;
  liens: Liens;
  justificatif: File;
};

export async function envoyerDemandePrestataire(_p: DemandePayload): Promise<ActionResult> {
  await wait(1100);
  return { ok: true };
}

export type PublicationPayload = {
  id?: string; // présent quand on reprend un brouillon
  type: PublicationType;
  titre: string;
  texte: string;
  categorie: CategoryId;
  lienExterne?: { label: string; url: string };
  liensExternes?: { label: string; url: string }[];
  hashtags?: string[];
  // Spécifique Article
  chapeau?: string;
  image?: string;
  source?: string;
  // Spécifique Annonce
  typeAnnonce?: string;
  dateExpiration?: string;
  contactTelephone?: string;
  quartier?: string;
  // Spécifique Vidéo & Direct
  videoUrl?: string;
  videoDuree?: string;
  directStatut?: string;
  brouillon: boolean;
};

export async function enregistrerPublication(_p: PublicationPayload): Promise<ActionResult> {
  await wait();
  return { ok: true };
}

export async function supprimerPublication(_id: string): Promise<ActionResult> {
  await wait(600);
  return { ok: true };
}

export type ProfilPayload = { description: string; liens: Liens };

export async function enregistrerProfilPrestataire(_p: ProfilPayload): Promise<ActionResult> {
  await wait();
  return { ok: true };
}

/* ------------------------------------------------------------------ */
/* Paiements & Abonnements Mobile Money (Section 6 & 7 du PDF)       */
/* ------------------------------------------------------------------ */

export type SouscriptionAbonnementPayload = {
  formule: string;
  operateur: "M-Pesa" | "Orange Money" | "Airtel Money";
  telephone: string;
};

export async function souscrireAbonnement(_p: SouscriptionAbonnementPayload): Promise<ActionResult> {
  await wait(1200);
  return { ok: true };
}
