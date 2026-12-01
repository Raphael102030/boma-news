"use client";

import { useSyncExternalStore } from "react";

/**
 * Store partagé : ids des publications enregistrées sur cet appareil.
 * Synchronise les cartes du fil, la page détail, le compteur sur /moi et /enregistres.
 * ⚠️ À remplacer par l’API (favoris côté serveur).
 */
const KEY = "bomanews:enregistres";
const EMPTY: readonly string[] = [];

let savedIds: readonly string[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(savedIds));
  } catch {
    /* stockage indisponible : on reste en mémoire */
  }
}

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(parsed)) {
      savedIds = parsed.filter((x): x is string => typeof x === "string");
    }
  } catch {
    /* stockage indisponible : on reste en mémoire */
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!loaded) {
    load();
    emit();
  }
  return () => {
    listeners.delete(listener);
  };
}

export const useEnregistres = () =>
  useSyncExternalStore(
    subscribe,
    () => savedIds,
    () => EMPTY,
  );

export function basculerEnregistre(id: string) {
  load();
  savedIds = savedIds.includes(id)
    ? savedIds.filter((item) => item !== id)
    : [id, ...savedIds];
  persist();
  emit();
}

export function viderEnregistres() {
  load();
  if (savedIds.length === 0) return;
  savedIds = EMPTY;
  persist();
  emit();
}
