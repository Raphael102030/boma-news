"use client";

import { useSyncExternalStore } from "react";

/**
 * Petit store partagé : ids des notifications lues sur cet appareil.
 * Permet à la cloche et à la liste de rester synchronisées.
 * ⚠️ À remplacer par l’API (marquer comme lu côté serveur).
 */
const KEY = "bomanews:notifications-lues";
const EMPTY: readonly string[] = [];

let lues: readonly string[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(parsed)) lues = parsed.filter((x): x is string => typeof x === "string");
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

export const useNotificationsLues = () =>
  useSyncExternalStore(
    subscribe,
    () => lues,
    () => EMPTY,
  );

export function marquerCommeLues(ids: string[]) {
  load();
  const next = Array.from(new Set([...lues, ...ids]));
  if (next.length === lues.length) return;
  lues = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(lues));
  } catch {
    /* ignoré */
  }
  emit();
}
