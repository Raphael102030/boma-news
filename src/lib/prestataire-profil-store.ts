"use client";

import type { Liens } from "./mock-data";

export type StoredPrestataireProfil = {
  description: string;
  liens: Liens;
};

const keyFor = (slug: string) => `bomanews:prestataire-profil:${slug}`;

export function loadProfilLocal(slug: string): StoredPrestataireProfil | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(keyFor(slug));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredPrestataireProfil>;
    if (typeof parsed.description === "string" && parsed.liens && typeof parsed.liens === "object") {
      return { description: parsed.description, liens: parsed.liens };
    }
  } catch {
    /* stockage indisponible */
  }
  return null;
}

export function saveProfilLocal(slug: string, data: StoredPrestataireProfil) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(keyFor(slug), JSON.stringify(data));
  } catch {
    /* stockage indisponible */
  }
}
