import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Facebook, Globe, MessageCircle, Youtube, type LucideIcon } from "lucide-react";
import { Avatar } from "@/components/habitant/avatar";
import { BackButton } from "@/components/habitant/back-button";
import { categoryLabel } from "@/components/habitant/category-meta";
import { FollowButton } from "@/components/habitant/follow-button";
import { EmptyState, PageSkeleton } from "@/components/habitant/page-header";
import { PublicationCard } from "@/components/habitant/publication-card";
import { VerifiedBadge } from "@/components/habitant/verified-badge";
import { formatCount } from "@/lib/format";
import { CURRENT_USER, getPrestataire, publicationsDe, type Liens } from "@/lib/mock-data";

export const instant = false;

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  return { title: getPrestataire(slug)?.nom ?? "Prestataire" };
}

const LINKS: { key: keyof Liens; label: string; icon: LucideIcon }[] = [
  { key: "facebook", label: "Facebook", icon: Facebook },
  { key: "youtube", label: "YouTube", icon: Youtube },
  { key: "whatsapp", label: "WhatsApp", icon: MessageCircle },
  { key: "site", label: "Site web", icon: Globe },
];

async function PrestataireContent({ params }: { params: Params }) {
  const { slug } = await params;
  const p = getPrestataire(slug);
  if (!p) notFound();

  const publications = publicationsDe(p.slug);
  const liens = LINKS.filter((l) => p.liens[l.key]);

  return (
    <div className="pb-6">
      {/* Bandeau sobre uni */}
      <div className="relative h-28 bg-brand md:h-36 md:rounded-b-3xl">
        <div className="absolute left-2 top-2 rounded-xl bg-white/90">
          <BackButton />
        </div>
      </div>

      <div className="px-4 sm:px-6">
        <div className="-mt-10 flex items-end justify-between gap-3">
          <div className="rounded-2xl border-4 border-white bg-white">
            <Avatar name={p.nom} size="lg" />
          </div>
          <FollowButton name={p.nom} initial={CURRENT_USER.suivis.includes(p.slug)} />
        </div>

        <h1 className="mt-3 flex items-center gap-1.5 text-[22px] font-semibold tracking-tight">
          {p.nom}
          {p.verifie && <VerifiedBadge className="size-5" />}
        </h1>
        <p className="text-[13px] text-muted">
          {p.verifie ? "Prestataire vérifié · " : ""}
          {categoryLabel(p.categorie)}
        </p>

        <dl className="mt-4 flex gap-8">
          <div>
            <dt className="text-xs text-muted">Abonnés</dt>
            <dd className="text-lg font-semibold">{formatCount(p.abonnes)}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Publications</dt>
            <dd className="text-lg font-semibold">{publications.length}</dd>
          </div>
        </dl>

        <p className="mt-4 text-[15px] leading-relaxed text-ink/90">{p.description}</p>

        {liens.length > 0 && (
          <section aria-labelledby="liens" className="mt-6">
            <h2 id="liens" className="text-sm font-semibold">
              Retrouvez-nous aussi sur
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {liens.map(({ key, label, icon: Icon }) => (
                <li key={key}>
                  <a
                    href={p.liens[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-center gap-2 rounded-xl border border-black/10 text-sm font-medium transition-colors hover:bg-surface"
                  >
                    <Icon className="size-[18px] text-brand" aria-hidden />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="publications" className="mt-8">
          <h2 id="publications" className="mb-3 text-base font-semibold">
            Publications
          </h2>
          {publications.length === 0 ? (
            <EmptyState title="Aucune publication pour le moment" />
          ) : (
            <div className="space-y-3">
              {publications.map((pub) => (
                <PublicationCard key={pub.id} pub={pub} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function PrestatairePage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PrestataireContent params={params} />
    </Suspense>
  );
}
