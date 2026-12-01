"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { HorizontalScroll } from "@/components/habitant/horizontal-scroll";
import { EmptyState } from "@/components/habitant/page-header";
import { PublicationCard } from "@/components/habitant/publication-card";
import { buttonStyles } from "@/components/ui/button";
import { PUBLICATIONS, type PublicationType } from "@/lib/mock-data";
import { useEnregistres, viderEnregistres } from "@/lib/saved-publications";

type FilterId = "tout" | "article" | "annonce" | "media";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "tout", label: "Tout" },
  { id: "article", label: "Articles" },
  { id: "annonce", label: "Annonces" },
  { id: "media", label: "Vidéos & Directs" },
];

function matchesFilter(type: PublicationType, filter: FilterId) {
  if (filter === "tout") return true;
  if (filter === "media") return type === "video" || type === "direct";
  return type === filter;
}

export function SavedList() {
  const ids = useEnregistres();
  const [filter, setFilter] = useState<FilterId>("tout");

  const savedPublications = ids
    .map((id) => PUBLICATIONS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const filtered = savedPublications.filter((p) => matchesFilter(p.type, filter));

  if (savedPublications.length === 0) {
    return (
      <EmptyState
        title="Aucune publication enregistrée"
        text="Appuyez sur l’icône marque-page d’un article, d’une annonce ou d’une vidéo pour la retrouver ici plus tard."
        action={
          <Link href="/fil" className={buttonStyles("primary")}>
            Explorer le fil de Boma
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Barre filtres + bouton Tout effacer */}
      <div className="flex flex-col gap-3 rounded-2xl border border-black/[0.06] bg-white p-3 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <HorizontalScroll label="Filtrer les enregistrements">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            const count =
              f.id === "tout"
                ? savedPublications.length
                : savedPublications.filter((p) => matchesFilter(p.type, f.id)).length;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-black/10 bg-white text-ink hover:bg-surface"
                }`}
              >
                <span>{f.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                    active ? "bg-white/20 text-white" : "bg-surface text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </HorizontalScroll>

        <button
          type="button"
          onClick={viderEnregistres}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-black/10 px-3.5 text-xs font-semibold text-muted transition-colors hover:border-live/30 hover:bg-live/5 hover:text-live"
        >
          <Trash2 className="size-3.5" aria-hidden />
          Tout effacer
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="Aucun élément dans cette catégorie"
          text="Essayez un autre filtre pour afficher vos publications enregistrées."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((pub) => (
            <PublicationCard key={pub.id} pub={pub} />
          ))}
        </div>
      )}
    </div>
  );
}
