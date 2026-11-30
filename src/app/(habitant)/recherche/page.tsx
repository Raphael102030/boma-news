import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { BackButton } from "@/components/habitant/back-button";
import { CATEGORY_ICONS } from "@/components/habitant/category-meta";
import { EmptyState, PageSkeleton } from "@/components/habitant/page-header";
import { PrestataireRow } from "@/components/habitant/prestataire-row";
import { PublicationCard } from "@/components/habitant/publication-card";
import { RecentSearches, SaveRecentSearch } from "@/components/habitant/recent-searches";
import { CATEGORIES } from "@/lib/constants";
import { CURRENT_USER, listPublications, searchPrestataires } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Recherche" };

export const instant = false;

type SearchParams = Promise<{ q?: string; cat?: string }>;

async function RechercheContent({ searchParams }: { searchParams: SearchParams }) {
  const { q = "", cat } = await searchParams;
  const terme = q.trim();
  const category = CATEGORIES.find((c) => c.id === cat)?.id;
  const cherche = terme.length > 0 || Boolean(category);

  const prestataires = cherche ? searchPrestataires({ q: terme, cat: category }) : [];
  const publications = cherche ? listPublications({ q: terme, cat: category }) : [];

  const href = (c?: string) => {
    const params = new URLSearchParams();
    if (terme) params.set("q", terme);
    if (c) params.set("cat", c);
    const qs = params.toString();
    return qs ? `/recherche?${qs}` : "/recherche";
  };

  const chip = (active: boolean) =>
    `inline-flex h-9 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors ${
      active ? "border-brand bg-brand text-white" : "border-black/10 bg-white text-ink hover:bg-surface"
    }`;

  return (
    <div>
      <header className="sticky top-0 z-20 bg-white/95 px-4 pb-3 pt-3 backdrop-blur sm:px-6">
        <div className="flex items-center gap-2">
          <BackButton />
          <form action="/recherche" role="search" className="relative min-w-0 flex-1">
            <label htmlFor="recherche" className="sr-only">
              Rechercher à Boma
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              id="recherche"
              name="q"
              type="search"
              defaultValue={terme}
              autoFocus={!cherche}
              placeholder="Rechercher à Boma"
              className="h-12 w-full rounded-2xl bg-surface pl-11 pr-4 text-[15px] placeholder:text-muted/70 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/15"
            />
            {category && <input type="hidden" name="cat" value={category} />}
          </form>
        </div>

        <nav
          aria-label="Rubriques"
          className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          <Link href={href()} className={chip(!category)}>
            Tout
          </Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={href(c.id)} className={chip(category === c.id)}>
              {c.label}
            </Link>
          ))}
        </nav>
      </header>

      <div className="px-4 pt-3 sm:px-6">
        {!cherche ? (
          <div className="space-y-8">
            <RecentSearches />
            <section aria-labelledby="parcourir">
              <h2 id="parcourir" className="text-base font-semibold">
                Parcourir par rubrique
              </h2>
              <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CATEGORIES.map(({ id, label }) => {
                  const Icon = CATEGORY_ICONS[id];
                  return (
                    <li key={id}>
                      <Link
                        href={href(id)}
                        className="flex min-h-12 items-center gap-2.5 rounded-xl bg-surface px-3 text-sm font-medium transition-colors hover:bg-brand-soft"
                      >
                        <Icon className="size-[18px] shrink-0 text-brand" aria-hidden />
                        <span className="leading-snug">{label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        ) : (
          <>
            {terme && <SaveRecentSearch q={terme} />}

            {prestataires.length === 0 && publications.length === 0 ? (
              <EmptyState
                title={terme ? `Aucun résultat pour « ${terme} »` : "Aucune publication dans cette rubrique"}
                text="Vérifiez l’orthographe ou essayez un autre mot-clé ou une autre rubrique."
              />
            ) : (
              <div className="space-y-8">
                {prestataires.length > 0 && (
                  <section aria-labelledby="res-prestataires">
                    <h2 id="res-prestataires" className="mb-3 text-base font-semibold">
                      Prestataires
                    </h2>
                    <ul className="space-y-3">
                      {prestataires.map((p) => (
                        <PrestataireRow key={p.slug} p={p} following={CURRENT_USER.suivis.includes(p.slug)} />
                      ))}
                    </ul>
                  </section>
                )}

                {publications.length > 0 && (
                  <section aria-labelledby="res-publications">
                    <h2 id="res-publications" className="mb-3 text-base font-semibold">
                      Publications
                    </h2>
                    <div className="space-y-3">
                      {publications.map((pub) => (
                        <PublicationCard key={pub.id} pub={pub} />
                      ))}
                    </div>
                  </section>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function RecherchePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <RechercheContent searchParams={searchParams} />
    </Suspense>
  );
}
