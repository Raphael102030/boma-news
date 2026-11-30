import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Radio } from "lucide-react";
import { EmptyState, PageSkeleton } from "@/components/habitant/page-header";
import { VideoCard } from "@/components/habitant/publication-card";
import { PUBLICATIONS } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Vidéos de Boma" };

export const instant = false;

type SearchParams = Promise<{ filtre?: string; cat?: string }>;

const FILTRES = [
  { id: "tout", label: "Tout" },
  { id: "direct", label: "En direct" },
  { id: "replays", label: "Vidéos" },
  { id: "radio", label: "Radios & Journaux" },
  { id: "comedie", label: "Comédies & Sketchs" },
] as const;

async function VideosContent({ searchParams }: { searchParams: SearchParams }) {
  const { filtre } = await searchParams;
  const actif = FILTRES.find((f) => f.id === filtre)?.id ?? "tout";

  let items = PUBLICATIONS.filter((p) => p.type === "video" || p.type === "direct");

  if (actif === "direct") {
    items = items.filter((p) => p.type === "direct");
  } else if (actif === "replays") {
    items = items.filter((p) => p.type === "video");
  } else if (actif === "radio") {
    items = items.filter((p) => p.categorie === "radio");
  } else if (actif === "comedie") {
    items = items.filter((p) => p.categorie === "comedie");
  }

  const directs = items.filter((p) => p.type === "direct");
  const videos = items.filter((p) => p.type === "video");
  const vide = items.length === 0;

  const grid = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8";

  return (
    <div className="space-y-6">
      {/* Barre de filtres style YouTube (puces horizontales discrètes) */}
      <nav
        aria-label="Filtrer les vidéos"
        className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {FILTRES.map((f) => {
          const isSelected = actif === f.id;
          return (
            <Link
              key={f.id}
              href={f.id === "tout" ? "/videos" : `/videos?filtre=${f.id}`}
              aria-current={isSelected ? "page" : undefined}
              className={`inline-flex h-8 shrink-0 items-center rounded-lg px-3.5 text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-ink text-white shadow-xs"
                  : "border border-black/[0.08] bg-white text-ink hover:bg-black/[0.04]"
              }`}
            >
              {f.id === "direct" && (
                <span className="mr-1.5 size-1.5 animate-pulse rounded-full bg-live" aria-hidden />
              )}
              {f.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-8">
        {vide && (
          <EmptyState
            title={actif === "direct" ? "Aucun direct en ce moment" : "Aucune vidéo trouvée"}
            text="Revenez plus tard ou sélectionnez une autre catégorie."
          />
        )}

        {/* Section En direct */}
        {directs.length > 0 && (
          <section aria-labelledby="videos-direct">
            <div className="mb-4 flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-full bg-live/10 text-live">
                <Radio className="size-4 animate-pulse" />
              </span>
              <h2 id="videos-direct" className="text-base font-bold text-ink">
                En direct à Boma
              </h2>
            </div>
            <div className={grid}>
              {directs.map((pub) => (
                <VideoCard key={pub.id} pub={pub} />
              ))}
            </div>
          </section>
        )}

        {/* Section Dernières vidéos */}
        {videos.length > 0 && (
          <section aria-labelledby="videos-recentes">
            <h2 id="videos-recentes" className="mb-4 text-base font-bold text-ink">
              {directs.length > 0 ? "Vidéos & Replays" : "Toutes les vidéos"}
            </h2>
            <div className={grid}>
              {videos.map((pub) => (
                <VideoCard key={pub.id} pub={pub} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default function VideosPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <VideosContent searchParams={searchParams} />
    </Suspense>
  );
}
