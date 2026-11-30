"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Clock, X } from "lucide-react";
import {
  addRecentSearch,
  clearRecentSearches,
  removeRecentSearch,
  useRecentSearches,
} from "@/lib/recent-searches";

/** Enregistre la recherche affichée (ne rend rien). */
export function SaveRecentSearch({ q }: { q: string }) {
  useEffect(() => {
    addRecentSearch(q);
  }, [q]);
  return null;
}

export function RecentSearches() {
  const items = useRecentSearches();
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="recherches-recentes">
      <div className="flex items-center justify-between">
        <h2 id="recherches-recentes" className="text-base font-semibold">
          Recherches récentes
        </h2>
        <button
          type="button"
          onClick={clearRecentSearches}
          className="text-sm font-medium text-brand hover:underline"
        >
          Effacer
        </button>
      </div>
      <ul className="mt-2">
        {items.map((term) => (
          <li key={term} className="flex items-center">
            <Link
              href={`/recherche?q=${encodeURIComponent(term)}`}
              className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-xl px-1 text-[15px] transition-colors hover:bg-surface"
            >
              <Clock className="size-4 shrink-0 text-muted" aria-hidden />
              <span className="truncate">{term}</span>
            </Link>
            <button
              type="button"
              onClick={() => removeRecentSearch(term)}
              aria-label={`Retirer « ${term} » des recherches récentes`}
              className="flex size-10 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface hover:text-ink"
            >
              <X className="size-4" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
