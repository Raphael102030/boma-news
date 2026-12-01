"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Heart, MessageCircle, Share2, Bookmark, Tv2 } from "lucide-react";
import { formatCount } from "@/lib/format";
import { getPrestataire, type Publication } from "@/lib/mock-data";
import { basculerEnregistre, useEnregistres } from "@/lib/saved-publications";
import { Avatar } from "./avatar";
import { CATEGORY_ICONS, categoryLabel } from "./category-meta";
import { VerifiedBadge } from "./verified-badge";

export function LivePill() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-live px-2 py-0.5 text-[11px] font-semibold text-white">
      <span className="size-1.5 animate-pulse rounded-full bg-white" aria-hidden />
      EN DIRECT
    </span>
  );
}

export function PublicationMeta({ pub }: { pub: Publication }) {
  const auteur = getPrestataire(pub.auteur);
  return (
    <p className="flex items-center gap-1 text-[13px] text-muted">
      <span className="truncate">{auteur?.nom}</span>
      {auteur?.verifie && <VerifiedBadge className="size-3.5" />}
      <span aria-hidden>·</span>
      <span className="shrink-0">
        {pub.depuis}
        {pub.vues ? ` · ${formatCount(pub.vues)} vues` : ""}
      </span>
    </p>
  );
}

/** Carte sociale du fil : style Facebook/Twitter avec avatar, engagement visible. */
export function PublicationCard({ pub }: { pub: Publication }) {
  const auteur = getPrestataire(pub.auteur);
  const Icon = CATEGORY_ICONS[pub.categorie];
  const isMedia = pub.type === "video" || pub.type === "direct";

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(pub.likes);
  const enregistres = useEnregistres();
  const saved = enregistres.includes(pub.id);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked((v) => !v);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    basculerEnregistre(pub.id);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ title: pub.titre, url: `/publication/${pub.id}` }).catch(() => {});
    }
  };

  return (
    <article className="rounded-2xl border border-black/[0.07] bg-white shadow-xs transition-all hover:shadow-md hover:border-black/[0.12] overflow-hidden">
      {/* En-tête auteur */}
      <Link href={`/publication/${pub.id}`} className="flex items-start gap-3 p-4 pb-3">
        <Avatar name={auteur?.nom ?? "?"} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-semibold text-[14px] text-ink truncate">{auteur?.nom}</span>
            {auteur?.verifie && <VerifiedBadge className="size-3.5 shrink-0" />}
            {pub.type === "direct" && <LivePill />}
          </div>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-[12px] text-muted">{pub.depuis}</span>
            <span className="text-muted/50 text-[12px]">·</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand">
              {pub.type === "direct" ? <Tv2 className="size-3" /> : <Icon className="size-3" />}
              {pub.type === "direct" ? "Direct" : categoryLabel(pub.categorie)}
            </span>
          </div>
        </div>
      </Link>

      {/* Contenu */}
      <Link href={`/publication/${pub.id}`} className="block px-4 pb-3">
        <h3 className="text-[15px] font-bold leading-snug text-ink line-clamp-2">{pub.titre}</h3>
        <p className="mt-1 text-[13px] text-muted line-clamp-2 leading-relaxed">{pub.texte}</p>
      </Link>

      {/* Vignette média */}
      {isMedia && (
        <Link href={`/publication/${pub.id}`} className="block mx-4 mb-3">
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-slate-900">
            <span className="flex size-12 items-center justify-center rounded-full bg-white/95 text-brand shadow-lg">
              <Play className="size-5 translate-x-0.5 fill-current" aria-hidden />
            </span>
            {pub.dureeVideo && pub.type !== "direct" && (
              <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/60 px-1.5 py-0.5 text-[11px] font-medium text-white">
                {pub.dureeVideo}
              </span>
            )}
            {pub.vues && (
              <span className="absolute bottom-2.5 left-2.5 text-[11px] font-medium text-white/90">
                {formatCount(pub.vues)} vues
              </span>
            )}
          </div>
        </Link>
      )}

      {/* Barre d'engagement */}
      <div className="flex items-center gap-1 border-t border-black/[0.05] px-3 py-2">
        <button
          onClick={handleLike}
          aria-label={liked ? "Ne plus aimer" : "J'aime"}
          className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
            liked
              ? "bg-red-50 text-red-500"
              : "text-muted hover:bg-surface hover:text-ink"
          }`}
        >
          <Heart className={`size-4 ${liked ? "fill-current" : ""}`} aria-hidden />
          <span>{formatCount(likeCount)}</span>
        </button>

        <Link
          href={`/publication/${pub.id}#commentaires`}
          className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-medium text-muted hover:bg-surface hover:text-ink transition-colors"
        >
          <MessageCircle className="size-4" aria-hidden />
          <span>{pub.commentaires.length > 0 ? pub.commentaires.length : ""}</span>
          <span className="hidden sm:inline">Commenter</span>
        </Link>

        <button
          onClick={handleShare}
          aria-label="Partager"
          className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-medium text-muted hover:bg-surface hover:text-ink transition-colors"
        >
          <Share2 className="size-4" aria-hidden />
          <span className="hidden sm:inline">Partager</span>
        </button>

        <button
          onClick={handleSave}
          aria-label={saved ? "Retirer des enregistrés" : "Enregistrer"}
          className={`ml-auto flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
            saved ? "text-brand" : "text-muted hover:bg-surface hover:text-ink"
          }`}
        >
          <Bookmark className={`size-4 ${saved ? "fill-current" : ""}`} aria-hidden />
        </button>
      </div>
    </article>
  );
}

/** Carte vidéo style YouTube pour desktop & mobile : miniature 16:9 épurée + avatar et métadonnées en dessous. */
export function VideoCard({ pub }: { pub: Publication }) {
  const auteur = getPrestataire(pub.auteur);
  return (
    <article className="group flex flex-col">
      {/* Miniature 16:9 YouTube */}
      <Link
        href={`/publication/${pub.id}`}
        className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-900 shadow-xs transition-all duration-300 group-hover:shadow-md"
      >
        {/* Bouton play au centre avec effet glassmorphism */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md shadow-lg transition-transform duration-200 group-hover:scale-110 group-hover:bg-brand">
            <Play className="size-5 translate-x-0.5 fill-current" aria-hidden />
          </span>
        </div>

        {/* Badges durée ou EN DIRECT style YouTube */}
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
          {pub.type === "direct" ? (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-live px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
              <span className="size-1.5 animate-pulse rounded-full bg-white" />
              EN DIRECT
            </span>
          ) : pub.dureeVideo ? (
            <span className="rounded-md bg-black/85 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white backdrop-blur-xs">
              {pub.dureeVideo}
            </span>
          ) : null}
        </div>
      </Link>

      {/* Métadonnées YouTube : Avatar à gauche, Titre + Chaîne + Vues à droite */}
      <div className="mt-3 flex items-start gap-3">
        {auteur && (
          <Link
            href={`/prestataire/${auteur.slug}`}
            className="shrink-0 transition-opacity hover:opacity-85"
            aria-label={`Chaîne de ${auteur.nom}`}
          >
            <Avatar name={auteur.nom} size="sm" />
          </Link>
        )}

        <div className="min-w-0 flex-1">
          <Link href={`/publication/${pub.id}`}>
            <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
              {pub.titre}
            </h3>
          </Link>

          {auteur && (
            <Link
              href={`/prestataire/${auteur.slug}`}
              className="mt-1 inline-flex items-center gap-1 text-[13px] text-muted transition-colors hover:text-ink"
            >
              <span className="truncate">{auteur.nom}</span>
              {auteur.verifie && <VerifiedBadge className="size-3.5 shrink-0" />}
            </Link>
          )}

          <p className="mt-0.5 text-[12px] text-muted">
            {pub.vues ? `${formatCount(pub.vues)} vues · ` : ""}
            {pub.depuis}
          </p>
        </div>
      </div>
    </article>
  );
}
