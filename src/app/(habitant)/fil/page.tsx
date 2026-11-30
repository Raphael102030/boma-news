import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { NotificationBell } from "@/components/habitant/notification-bell";
import { EmptyState, PageSkeleton } from "@/components/habitant/page-header";
import { PublicationCard } from "@/components/habitant/publication-card";
import { Avatar } from "@/components/habitant/avatar";
import { Logo } from "@/components/ui/logo";
import { CATEGORIES } from "@/lib/constants";
import { CURRENT_USER, PRESTATAIRES, PUBLICATIONS, idsNotificationsNonLues, listPublications } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Le fil de Boma" };

export const instant = false;

type SearchParams = Promise<{ cat?: string; onglet?: string }>;

async function FilContent({ searchParams }: { searchParams: SearchParams }) {
  const { cat, onglet } = await searchParams;
  const category = CATEGORIES.find((c) => c.id === cat)?.id;
  const tab = onglet === "actualites" ? "actualites" : "pour-vous";

  const nonLues = idsNotificationsNonLues();
  const items = listPublications({ cat: category, actualites: tab === "actualites" });

  /** Prestataires à afficher dans la Stories bar (suivis en premier, puis les autres). */
  const storiesPrestataires = [
    ...PRESTATAIRES.filter((p) => CURRENT_USER.suivis.includes(p.slug)),
    ...PRESTATAIRES.filter((p) => !CURRENT_USER.suivis.includes(p.slug)),
  ];

  /** Construit une URL du fil en conservant l’onglet et la rubrique. */
  const href = (next: { cat?: string; onglet?: string }) => {
    const params = new URLSearchParams();
    const nextTab = "onglet" in next ? next.onglet : onglet;
    const nextCat = "cat" in next ? next.cat : category;
    if (nextTab && nextTab !== "pour-vous") params.set("onglet", nextTab);
    if (nextCat) params.set("cat", nextCat);
    const qs = params.toString();
    return qs ? `/fil?${qs}` : "/fil";
  };

  const chip = (active: boolean) =>
    `inline-flex h-9 shrink-0 items-center rounded-full border px-4 text-sm font-medium transition-colors ${
      active ? "border-brand bg-brand text-white" : "border-black/10 bg-white text-ink hover:bg-surface"
    }`;

  return (
    <div className="space-y-4">
      <header className="sticky top-2 z-20 rounded-3xl border border-black/[0.06] bg-white/90 p-4 shadow-xs backdrop-blur-md sm:p-5">
        <div className="flex items-center justify-between md:hidden">
          <Logo href="/fil" />
          <NotificationBell nonLues={nonLues} />
        </div>

        <div className="mt-3 flex items-center gap-3 md:mt-0">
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
              placeholder="Rechercher à Boma (actualités, commerces, annonces...)"
              className="h-11 w-full rounded-2xl border border-black/10 bg-surface/50 pl-11 pr-4 text-sm placeholder:text-muted/70 transition-colors focus:border-brand focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/15"
            />
            {category && <input type="hidden" name="cat" value={category} />}
          </form>
          <div className="hidden md:block">
            <NotificationBell nonLues={nonLues} />
          </div>
        </div>

        {/* Onglets */}
        <div className="mt-3 flex gap-6 border-b border-black/5" role="tablist" aria-label="Fil">
          {[
            { id: "pour-vous", label: "Pour vous" },
            { id: "actualites", label: "Actualités" },
          ].map((t) => (
            <Link
              key={t.id}
              href={href({ onglet: t.id })}
              role="tab"
              aria-selected={tab === t.id}
              className={`-mb-px border-b-2 pb-2.5 text-[15px] font-semibold transition-colors ${
                tab === t.id ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {t.label}
            </Link>
          ))}
        </div>

        {/* Rubriques */}
        <nav
          aria-label="Rubriques"
          className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          <Link href={href({ cat: undefined })} className={chip(!category)}>
            Tout
          </Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} href={href({ cat: c.id })} className={chip(category === c.id)}>
              {c.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Stories bar — chaînes suivies */}
      <div className="relative">
        <nav
          aria-label="Chaînes"
          className="no-scrollbar flex gap-4 overflow-x-auto py-3 px-0.5"
        >
          {storiesPrestataires.map((p) => {
            const isLive = PUBLICATIONS.some(
              (pub) => pub.auteur === p.slug && pub.type === "direct"
            );
            const isSuivi = CURRENT_USER.suivis.includes(p.slug);
            return (
              <Link
                href={`/prestataire/${p.slug}`}
                key={p.slug}
                className="flex flex-col items-center gap-1.5 shrink-0 group"
              >
                <div
                  className={`relative p-0.5 rounded-full transition-transform group-hover:scale-105 ${
                    isLive
                      ? "bg-live"
                      : isSuivi
                      ? "bg-brand"
                      : "bg-black/10"
                  }`}
                >
                  <div className="rounded-full bg-white p-0.5">
                    <Avatar name={p.nom} size="sm" />
                  </div>
                  {isLive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-live px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-white shadow-sm">
                      LIVE
                    </span>
                  )}
                </div>
                <span className="w-16 truncate text-center text-[11px] font-medium text-ink leading-tight">
                  {p.nom.split(" ")[0]}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <section aria-label="Publications" className="grid gap-3.5 sm:grid-cols-1 lg:grid-cols-2 pt-1">
        {items.length === 0 ? (
          <div className="col-span-full">
            <EmptyState
              title="Aucune publication trouvée"
              text="Essayez une autre rubrique ou un autre mot-clé."
            />
          </div>
        ) : (
          items.map((pub) => <PublicationCard key={pub.id} pub={pub} />)
        )}
      </section>
    </div>
  );
}

export default function FilPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <FilContent searchParams={searchParams} />
    </Suspense>
  );
}
