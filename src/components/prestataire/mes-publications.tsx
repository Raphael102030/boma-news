"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  ExternalLink,
  FileEdit,
  Globe,
  Heart,
  Layers,
  Link2,
  Lock,
  Megaphone,
  Play,
  Plus,
  Radio,
  Trash2,
  Video,
} from "lucide-react";
import { EmptyState } from "@/components/habitant/page-header";
import { categoryLabel } from "@/components/habitant/category-meta";
import { FieldError } from "@/components/ui/field";
import type { CategoryId } from "@/lib/constants";
import { formatCount } from "@/lib/format";
import type { PublicationType } from "@/lib/mock-data";
import { supprimerPublication } from "@/lib/prestataire";

export type Ligne = {
  id: string;
  titre: string;
  type: PublicationType;
  categorie: CategoryId;
  depuis: string;
  vues?: number;
  likes?: number;
  commentaires?: number;
  lienExterne?: { label: string; url: string };
};

// 4 catégories demandées : Vidéo, Annonce, Événement, Lien (+ Toutes)
export type CategoriePublicite = "toutes" | "video" | "annonce" | "evenement" | "lien";

interface FiltreConfig {
  id: CategoriePublicite;
  label: string;
  description: string;
  icon: React.ReactNode;
}

const CATEGORIES_PUBLICITES: FiltreConfig[] = [
  {
    id: "toutes",
    label: "Toutes",
    description: "Toutes vos publicités",
    icon: <Layers className="size-3.5" />,
  },
  {
    id: "video",
    label: "Vidéos",
    description: "Vidéos et diffusions directes",
    icon: <Video className="size-3.5" />,
  },
  {
    id: "annonce",
    label: "Annonces",
    description: "Communiqués et annonces officielles",
    icon: <Megaphone className="size-3.5" />,
  },
  {
    id: "evenement",
    label: "Événements",
    description: "Rendez-vous, promotions et festivités",
    icon: <Calendar className="size-3.5" />,
  },
  {
    id: "lien",
    label: "Liens",
    description: "Liens vers boutiques, chaînes et réseaux",
    icon: <Link2 className="size-3.5" />,
  },
];

/** Fonction de filtrage d'une publicité selon la catégorie sélectionnée */
function correspondCategorie(item: Ligne, cat: CategoriePublicite): boolean {
  if (cat === "toutes") return true;

  if (cat === "video") {
    return item.type === "video" || item.type === "direct";
  }

  if (cat === "evenement") {
    return (
      item.categorie === "evenements" ||
      item.titre.toLowerCase().includes("événement") ||
      item.titre.toLowerCase().includes("evenement") ||
      item.titre.toLowerCase().includes("journée") ||
      item.titre.toLowerCase().includes("fête") ||
      item.titre.toLowerCase().includes("séminaire")
    );
  }

  if (cat === "annonce") {
    // Annonces hors événements purs
    const isEvent =
      item.categorie === "evenements" ||
      item.titre.toLowerCase().includes("événement") ||
      item.titre.toLowerCase().includes("evenement");
    return item.type === "annonce" && !isEvent;
  }

  if (cat === "lien") {
    return Boolean(item.lienExterne) || item.type === "article";
  }

  return true;
}

/** Obtenir l'habillage visuel (couleurs unies sobres, icône, badges) selon le type de contenu */
function getHabillagePublicite(item: Ligne) {
  if (item.type === "video" || item.type === "direct") {
    return {
      bgColor: "bg-slate-900",
      badgeText: item.type === "direct" ? "LIVE" : "VIDÉO",
      badgeColor: item.type === "direct" ? "bg-live text-white" : "bg-brand text-white",
      centerIcon: <Play className="size-5 translate-x-0.5 fill-current" />,
    };
  }

  if (
    item.categorie === "evenements" ||
    item.titre.toLowerCase().includes("événement") ||
    item.titre.toLowerCase().includes("evenement")
  ) {
    return {
      bgColor: "bg-zinc-900",
      badgeText: "ÉVÉNEMENT",
      badgeColor: "bg-emerald-600 text-white",
      centerIcon: <Calendar className="size-5" />,
    };
  }

  if (item.type === "annonce") {
    return {
      bgColor: "bg-neutral-900",
      badgeText: "ANNONCE",
      badgeColor: "bg-amber-600 text-white",
      centerIcon: <Megaphone className="size-5" />,
    };
  }

  // Liens / Articles
  return {
    bgColor: "bg-slate-900",
    badgeText: item.lienExterne ? "LIEN WEB" : "ARTICLE",
    badgeColor: "bg-blue-600 text-white",
    centerIcon: <ExternalLink className="size-5" />,
  };
}

export function MesPublications({
  publiees,
  brouillons,
}: {
  publiees: Ligne[];
  brouillons: Ligne[];
}) {
  const [retirees, setRetirees] = useState<string[]>([]);
  const [confirmer, setConfirmer] = useState<string | null>(null);
  const [occupee, setOccupee] = useState<string | null>(null);
  const [error, setError] = useState<string>();
  const [categorieActive, setCategorieActive] = useState<CategoriePublicite>("toutes");
  const [afficherBrouillons, setAfficherBrouillons] = useState(false);

  async function supprimer(id: string) {
    setOccupee(id);
    setError(undefined);
    try {
      const res = await supprimerPublication(id);
      if (!res.ok) {
        setError(res.message);
        return;
      }
      setRetirees((r) => [...r, id]);
      setConfirmer(null);
    } catch {
      setError("Suppression impossible pour le moment. Réessayez.");
    } finally {
      setOccupee(null);
    }
  }

  const p = publiees.filter((l) => !retirees.includes(l.id));
  const b = brouillons.filter((l) => !retirees.includes(l.id));

  // Filtrage par catégorie
  const publieesFiltrees = p.filter((l) => correspondCategorie(l, categorieActive));
  const brouillonsFiltres = b.filter((l) => correspondCategorie(l, categorieActive));

  const items = afficherBrouillons
    ? brouillonsFiltres.map((l) => ({ ...l, isBrouillon: true }))
    : publieesFiltrees.map((l) => ({ ...l, isBrouillon: false }));

  const categorieCourante = CATEGORIES_PUBLICITES.find((c) => c.id === categorieActive)!;

  return (
    <div className="space-y-6">
      {error && <FieldError>{error}</FieldError>}

      {/* ── BARRE DE CATÉGORIES (Vidéos, Annonces, Événements, Liens) ────────── */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-muted">
            Filtrer par format :
          </p>
          <span className="text-[11px] text-muted">
            {items.length} {items.length > 1 ? "publicités affichées" : "publicité affichée"}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES_PUBLICITES.map((cat) => {
            const count =
              cat.id === "toutes"
                ? p.length + b.length
                : p.filter((l) => correspondCategorie(l, cat.id)).length +
                  b.filter((l) => correspondCategorie(l, cat.id)).length;
            const isActive = categorieActive === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategorieActive(cat.id)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-brand text-white shadow-[0_3px_12px_rgba(0,113,227,0.35)] scale-[1.02]"
                    : "border border-black/10 bg-white text-ink/80 hover:bg-surface hover:text-ink active:scale-95"
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                    isActive ? "bg-white/25 text-white" : "bg-black/[0.06] text-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── SOUS-ONGLETS : En ligne vs Brouillons ─────────────────────── */}
      <div className="flex items-center justify-between border-b border-black/[0.08] pb-2.5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setAfficherBrouillons(false)}
            className={`flex items-center gap-1.5 pb-1 text-xs font-bold transition-all ${
              !afficherBrouillons
                ? "border-b-2 border-brand text-brand"
                : "text-muted hover:text-ink"
            }`}
          >
            <Globe className="size-3.5" />
            <span>En ligne</span>
            <span className="text-[11px] font-medium opacity-70">
              ({publieesFiltrees.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setAfficherBrouillons(true)}
            className={`flex items-center gap-1.5 pb-1 text-xs font-bold transition-all ${
              afficherBrouillons
                ? "border-b-2 border-amber-500 text-amber-600"
                : "text-muted hover:text-ink"
            }`}
          >
            <Lock className="size-3.5" />
            <span>Brouillons</span>
            <span className="text-[11px] font-medium opacity-70">
              ({brouillonsFiltres.length})
            </span>
          </button>
        </div>

        <Link
          href="/espace/publier"
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
        >
          <Plus className="size-3.5" />
          <span>Créer dans cette catégorie</span>
        </Link>
      </div>

      {/* ── GRILLE STYLE TIKTOK DES PUBLICITÉS ─────────────────────────── */}
      {items.length === 0 ? (
        <EmptyState
          title={
            afficherBrouillons
              ? `Aucun brouillon de type « ${categorieCourante.label} »`
              : `Aucune publicité de type « ${categorieCourante.label} »`
          }
          text={`Diffusez dès maintenant votre premier contenu sous format ${categorieCourante.label.toLowerCase()} auprès de la communauté de Boma.`}
          action={
            <Link
              href="/espace/publier"
              className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-full bg-brand px-4 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-all hover:bg-brand-dark"
            >
              <Plus className="size-4" />
              <span>Publier une {categorieCourante.label.slice(0, -1)}</span>
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((l) => {
            const habillage = getHabillagePublicite(l);

            return (
              <div key={l.id} className="group relative flex flex-col">
                {/* ── Carte ratio 3:4 style simple et normal ── */}
                <div
                  className={`relative aspect-[3/4] w-full overflow-hidden rounded-2xl ${habillage.bgColor} shadow-xs transition-all duration-200 group-hover:shadow-md`}
                >
                  {/* Badge thématique en haut à gauche */}
                  <div className="absolute left-2.5 top-2.5 z-10 flex flex-wrap gap-1">
                    <span className="inline-flex items-center rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white">
                      {categoryLabel(l.categorie)}
                    </span>
                  </div>

                  {/* Badge de format en haut à droite */}
                  <div className="absolute right-2.5 top-2.5 z-10">
                    {l.isBrouillon ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                        <Clock className="size-3" /> Brouillon
                      </span>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase shadow-xs ${habillage.badgeColor}`}
                      >
                        {l.type === "direct" && (
                          <span className="size-1.5 animate-pulse rounded-full bg-white" />
                        )}
                        {habillage.badgeText}
                      </span>
                    )}
                  </div>

                  {/* Bouton central d'interaction */}
                  <Link
                    href={l.isBrouillon ? `/espace/publier?brouillon=${l.id}` : `/publication/${l.id}`}
                    className="absolute inset-0 flex items-center justify-center"
                    title={l.titre}
                  >
                    <span className="flex size-11 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-200 group-hover:scale-105 group-hover:bg-white group-hover:text-ink">
                      {l.isBrouillon ? <FileEdit className="size-5" /> : habillage.centerIcon}
                    </span>
                  </Link>

                  {/* Bandeau d'informations en bas de vignette (fond uni sobre) */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/75 p-3">
                    {l.isBrouillon ? (
                      <p className="text-[11px] font-semibold text-white/90">
                        {l.depuis}
                      </p>
                    ) : (
                      <div className="flex flex-col gap-1">
                        {/* URL externe discrète pour les liens */}
                        {l.lienExterne && (
                          <p className="flex items-center gap-1 truncate text-[10px] font-medium text-white/75">
                            <Link2 className="size-2.5 shrink-0" />
                            <span className="truncate">{l.lienExterne.label}</span>
                          </p>
                        )}

                        <div className="flex items-center justify-between text-xs text-white">
                          {/* Compteur de vues style TikTok (Play icon + formatCount) */}
                          <span className="flex items-center gap-1 font-bold">
                            <Play className="size-3.5 fill-current" />
                            <span>{formatCount(l.vues ?? 0)}</span>
                          </span>

                          {/* J'aime */}
                          <span className="flex items-center gap-1 font-semibold text-white/90">
                            <Heart className="size-3.5 fill-rose-500 text-rose-500" />
                            <span>{l.likes ?? 0}</span>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Titre et actions sous la vignette */}
                <div className="mt-2.5 flex items-start justify-between gap-1.5 px-0.5">
                  <div className="min-w-0 flex-1">
                    <Link
                      href={l.isBrouillon ? `/espace/publier?brouillon=${l.id}` : `/publication/${l.id}`}
                    >
                      <h3 className="line-clamp-2 text-xs font-bold leading-snug text-ink transition-colors group-hover:text-brand">
                        {l.titre}
                      </h3>
                    </Link>
                    <p className="mt-0.5 text-[11px] text-muted">{l.depuis}</p>
                  </div>

                  {/* Actions rapides */}
                  <div className="flex shrink-0 items-center gap-0.5 pt-0.5">
                    {l.lienExterne && (
                      <a
                        href={l.lienExterne.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex size-7 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-brand"
                        title={l.lienExterne.label}
                        aria-label={l.lienExterne.label}
                      >
                        <ExternalLink className="size-3.5" />
                      </a>
                    )}

                    {confirmer === l.id ? (
                      <div className="flex items-center gap-1 rounded-lg bg-red-50 p-1 text-[11px] font-bold text-live">
                        <button
                          type="button"
                          onClick={() => void supprimer(l.id)}
                          disabled={occupee === l.id}
                          className="px-1 hover:underline"
                        >
                          Oui
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmer(null)}
                          className="px-1 text-muted hover:text-ink"
                        >
                          Non
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmer(l.id)}
                        className="flex size-7 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-live"
                        title="Supprimer la publication"
                        aria-label="Supprimer la publication"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
