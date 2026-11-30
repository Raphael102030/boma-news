"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Radio, Search, Sparkles, X } from "lucide-react";
import { Avatar } from "@/components/habitant/avatar";
import { FollowButton } from "@/components/habitant/follow-button";
import { LivePill } from "@/components/habitant/publication-card";
import { VerifiedBadge } from "@/components/habitant/verified-badge";
import { formatCount } from "@/lib/format";
import { CURRENT_USER, PRESTATAIRES, PUBLICATIONS } from "@/lib/mock-data";

const STORAGE_KEY = "bomanews_desktop_rail_open";

/** Colonne latérale droite repliable avec persistance d'état sur grand écran (ordinateur ≥ xl). */
export function DesktopRail() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(true);

  // Restaurer l'état fermé/ouvert depuis le stockage local pour éviter la réinitialisation lors des recherches/navigations
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        setIsOpen(saved === "true");
      }
    } catch {
      /* ignore */
    }
  }, []);

  const handleToggle = (openState: boolean) => {
    setIsOpen(openState);
    try {
      localStorage.setItem(STORAGE_KEY, String(openState));
    } catch {
      /* ignore */
    }
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const q = (formData.get("q") as string)?.trim();
    if (q) {
      router.push(`/recherche?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/recherche");
    }
  };

  const directActif = PUBLICATIONS.find((p) => p.type === "direct");
  const suggestions = PRESTATAIRES.slice(0, 3);

  return (
    <>
      {/* Bouton circulaire (border-radius 50%) flottant en haut à droite pour ouvrir le menu */}
      {!isOpen && (
        <div className="fixed top-4 right-4 z-40 hidden xl:block">
          <button
            type="button"
            onClick={() => handleToggle(true)}
            title="Ouvrir le menu"
            aria-label="Ouvrir le menu"
            className="flex size-11 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-sm transition-all hover:border-brand/40 hover:text-brand hover:shadow-md active:scale-95"
          >
            <Menu className="size-5" strokeWidth={2.2} />
          </button>
        </div>
      )}

      {/* Colonne latérale droite (pliable : se replie / entre ou sort) */}
      <aside
        aria-label="Informations complémentaires"
        className={`sticky top-0 hidden h-dvh flex-col border-l border-black/[0.08] bg-white shadow-xs transition-all duration-300 ease-in-out xl:flex ${
          isOpen
            ? "w-80 shrink-0 p-5 opacity-100 overflow-y-auto"
            : "w-0 shrink-0 p-0 border-l-0 opacity-0 pointer-events-none overflow-hidden"
        }`}
      >
        {/* En-tête avec barre de recherche et bouton de repli style panneau droit */}
        <div className="flex items-center gap-2">
          <form
            onSubmit={handleSearch}
            role="search"
            className="relative min-w-0 flex-1"
          >
            <label htmlFor="rail-recherche" className="sr-only">
              Rechercher à Boma
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden
            />
            <input
              id="rail-recherche"
              name="q"
              type="search"
              placeholder="Rechercher à Boma..."
              className="h-10 w-full rounded-full border border-black/10 bg-white pl-10 pr-4 text-sm placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </form>

          {/* Bouton circulaire (border-radius 50%) pour fermer le menu */}
          <button
            type="button"
            onClick={() => handleToggle(false)}
            title="Fermer le menu"
            aria-label="Fermer le menu"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-muted shadow-xs transition-all hover:bg-surface hover:text-ink hover:border-black/20 active:scale-95"
          >
            <X className="size-5" strokeWidth={2.2} />
          </button>
        </div>

        <div className="mt-5 flex flex-1 flex-col gap-5">
          {/* Direct en cours (si disponible) */}
          {directActif && (
            <section aria-labelledby="rail-direct-title" className="rounded-2xl border border-live/20 bg-live/5 p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-live">
                  <Radio className="size-3.5 animate-pulse" aria-hidden />
                  En direct
                </span>
                <LivePill />
              </div>
              <h3 id="rail-direct-title" className="mt-2 text-sm font-semibold leading-snug">
                {directActif.titre}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{directActif.texte}</p>
              <Link
                href={`/publication/${directActif.id}`}
                className="mt-3 inline-flex h-8 items-center justify-center rounded-full bg-live px-4 text-xs font-semibold text-white transition-colors hover:bg-live/90"
              >
                Rejoindre le direct
              </Link>
            </section>
          )}

          {/* Prestataires recommandés */}
          <section
            aria-labelledby="rail-suggestions-title"
            className="rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xs"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-brand" aria-hidden />
              <h3 id="rail-suggestions-title" className="text-sm font-semibold">
                À suivre à Boma
              </h3>
            </div>
            <ul className="mt-3 divide-y divide-black/5">
              {suggestions.map((p) => {
                const isFollowing = CURRENT_USER.suivis.includes(p.slug);
                return (
                  <li key={p.slug} className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1">
                    <Link href={`/prestataire/${p.slug}`} className="flex min-w-0 flex-1 items-center gap-2.5">
                      <Avatar name={p.nom} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-1 truncate text-xs font-semibold">
                          <span className="truncate">{p.nom}</span>
                          {p.verifie && <VerifiedBadge className="size-3.5" />}
                        </p>
                        <p className="text-[11px] text-muted">{formatCount(p.abonnes)} abonnés</p>
                      </div>
                    </Link>
                    <FollowButton name={p.nom} initial={isFollowing} />
                  </li>
                );
              })}
            </ul>
            <Link
              href="/suivis"
              className="mt-3 block text-center text-xs font-medium text-brand hover:underline"
            >
              Voir plus de prestataires
            </Link>
          </section>

          {/* Footer discret */}
          <footer className="mt-auto px-1 text-[11px] leading-relaxed text-muted">
            <div className="flex flex-wrap gap-x-2 gap-y-1">
              {CURRENT_USER.prestataire ? (
                <Link href="/espace" className="font-semibold text-brand hover:underline">
                  Espace Pro
                </Link>
              ) : (
                <Link href="/devenir-prestataire" className="hover:text-ink hover:underline">
                  Devenir prestataire
                </Link>
              )}
              <span>·</span>
              <Link href="/categories" className="hover:text-ink hover:underline">
                Rubriques
              </Link>
              <span>·</span>
              <Link href="/notifications/preferences" className="hover:text-ink hover:underline">
                Alertes
              </Link>
            </div>
            <p className="mt-2 text-muted/80">© 2026 BomaNews · Ville de Boma</p>
          </footer>
        </div>
      </aside>
    </>
  );
}
