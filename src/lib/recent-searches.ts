"use client";

import { useSyncExternalStore } from "react";
import { normalize } from "./format";

/** Dernières recherches de l’habitant, gardées sur l’appareil (6 maximum). */
const KEY = "bomanews:recherches";
const MAX = 6;
const EMPTY: readonly string[] = [];

let items: readonly string[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (Array.isArray(parsed)) {
      items = parsed.filter((x): x is string => typeof x === "string").slice(0, MAX);
    }
  } catch {
    /* stockage indisponible */
  }
}

function save(next: readonly string[]) {
  items = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* ignoré */
  }
  emit();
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

export const useRecentSearches = () =>
  useSyncExternalStore(
    subscribe,
    () => items,
    () => EMPTY,
  );

export function addRecentSearch(q: string) {
  load();
  const term = q.trim();
  if (!term) return;
  const key = normalize(term);
  if (items[0] && normalize(items[0]) === key) return;
  save([term, ...items.filter((x) => normalize(x) !== key)].slice(0, MAX));
}

export function removeRecentSearch(q: string) {
  load();
  save(items.filter((x) => x !== q));
}

export function clearRecentSearches() {
  load();
  save(EMPTY);
}
