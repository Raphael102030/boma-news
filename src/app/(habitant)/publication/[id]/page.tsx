import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Avatar } from "@/components/habitant/avatar";
import { BackButton } from "@/components/habitant/back-button";
import { categoryLabel } from "@/components/habitant/category-meta";
import { Comments } from "@/components/habitant/comments";
import { FollowButton } from "@/components/habitant/follow-button";
import { PageSkeleton } from "@/components/habitant/page-header";
import { PublicationActions } from "@/components/habitant/publication-actions";
import { VideoCard } from "@/components/habitant/publication-card";
import { VerifiedBadge } from "@/components/habitant/verified-badge";
import { VideoPlayer } from "@/components/habitant/video-player";
import { formatCount, parseDuree } from "@/lib/format";
import { CURRENT_USER, PUBLICATIONS, getPrestataire, getPublication } from "@/lib/mock-data";

export const instant = false;

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  return { title: getPublication(id)?.titre ?? "Publication" };
}

async function PublicationContent({ params }: { params: Params }) {
  const { id } = await params;
  const pub = getPublication(id);
  if (!pub) notFound();

  const auteur = getPrestataire(pub.auteur);
  const isMedia = pub.type === "video" || pub.type === "direct";
  const autresVideos = PUBLICATIONS.filter(
    (p) => p.id !== pub.id && (p.type === "video" || p.type === "direct")
  ).slice(0, 3);

  return (
    <article className="pb-10">
      <div className="flex items-center gap-2 px-1 pb-3">
        <BackButton />
        <span className="text-sm font-medium text-muted">{categoryLabel(pub.categorie)}</span>
      </div>

      {/* Lecteur vidéo style YouTube */}
      {isMedia && (
        <div className="overflow-hidden rounded-2xl shadow-sm">
          <VideoPlayer
            titre={pub.titre}
            direct={pub.type === "direct"}
            dureeSecondes={parseDuree(pub.dureeVideo)}
            lienExterne={pub.lienExterne}
          />
        </div>
      )}

      {/* En-tête et métadonnées style YouTube */}
      <div className="pt-4">
        <h1 className="text-xl sm:text-2xl font-bold leading-snug tracking-tight text-ink">
          {pub.titre}
        </h1>

        {/* Barre Chaîne + Bouton S'abonner + Actions (Disposition YouTube Desktop) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-4">
          {auteur && (
            <div className="flex items-center gap-3 min-w-0">
              <Link href={`/prestataire/${auteur.slug}`} className="shrink-0">
                <Avatar name={auteur.nom} size="md" />
              </Link>
              <div className="min-w-0">
                <Link
                  href={`/prestataire/${auteur.slug}`}
                  className="flex items-center gap-1 font-semibold text-ink hover:text-brand"
                >
                  <span className="truncate">{auteur.nom}</span>
                  {auteur.verifie && <VerifiedBadge className="size-4 shrink-0" />}
                </Link>
                <p className="text-xs text-muted">
                  {formatCount(auteur.abonnes)} abonnés
                </p>
              </div>
              <div className="ml-2">
                <FollowButton
                  name={auteur.nom}
                  initial={CURRENT_USER.suivis.includes(auteur.slug)}
                />
              </div>
            </div>
          )}

          {/* Actions d'engagement (J'aime, Partager, Sauvegarder) */}
          <div className="flex items-center">
            <PublicationActions
              id={pub.id}
              titre={pub.titre}
              likes={pub.likes}
              commentaires={pub.commentaires.length}
            />
          </div>
        </div>

        {/* Boîte de description pliable style YouTube */}
        <div className="mt-4 rounded-2xl bg-black/[0.04] p-4 text-sm leading-relaxed text-ink/90 transition-colors hover:bg-black/[0.06]">
          <p className="font-semibold text-xs text-ink mb-1.5">
            {pub.vues ? `${formatCount(pub.vues)} vues · ` : ""}
            {pub.depuis}
            <span className="ml-2 text-brand">#{pub.categorie}</span>
          </p>

          <p className="whitespace-pre-line text-ink/85">{pub.texte}</p>

          {pub.lienExterne && (
            <div className="mt-3">
              <a
                href={pub.lienExterne.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-brand shadow-xs transition-colors hover:bg-brand-soft"
              >
                <ExternalLink className="size-3.5" aria-hidden />
                {pub.lienExterne.label}
              </a>
            </div>
          )}
        </div>

        {/* Section commentaires */}
        <div className="mt-8">
          <Comments initial={pub.commentaires} currentUser={CURRENT_USER.nom} />
        </div>

        {/* Section À regarder ensuite (YouTube Desktop Style) */}
        {isMedia && autresVideos.length > 0 && (
          <section className="mt-12 border-t border-black/[0.08] pt-6">
            <h2 className="mb-4 text-base font-bold text-ink">
              Autres vidéos à suivre à Boma
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {autresVideos.map((p) => (
                <VideoCard key={p.id} pub={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

export default function PublicationPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PublicationContent params={params} />
    </Suspense>
  );
}
