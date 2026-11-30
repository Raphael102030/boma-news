import type { Metadata } from "next";
import Link from "next/link";
import {
  CreditCard,
  Eye,
  Heart,
  Plus,
  Share2,
  ShieldCheck,
  Store,
  Users,
} from "lucide-react";
import { Avatar } from "@/components/habitant/avatar";
import { categoryLabel } from "@/components/habitant/category-meta";
import { PageHeader, EmptyState } from "@/components/habitant/page-header";
import { PublicationCard } from "@/components/habitant/publication-card";
import { VerifiedBadge } from "@/components/habitant/verified-badge";
import { EspaceNav } from "@/components/prestataire/espace-nav";
import { buttonStyles } from "@/components/ui/button";
import { formatCount } from "@/lib/format";
import {
  ABONNEMENT_CURRENT,
  brouillonsDe,
  FORMULES_ABONNEMENT,
  getCurrentPrestataire,
  getStatsPrestataire,
  publicationsDe,
} from "@/lib/mock-data";

export const metadata: Metadata = { title: "Mon espace prestataire" };

export const instant = false;

export default function EspaceDashboardPage() {
  const p = getCurrentPrestataire();

  // Si l'habitant n'est pas encore prestataire (principe YouTube : tout le monde est d'abord habitant)
  if (!p) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Mon espace prestataire"
          subtitle="Comme sur YouTube, chaque utilisateur est d'abord un habitant de Boma."
        />
        <div className="rounded-3xl border border-black/[0.08] bg-white p-8 text-center shadow-xs">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
            <Store className="size-7" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-ink">Devenir prestataire officiel</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Publiez des annonces, radios, cultes ou promotions au nom de votre organisation ou commerce à Boma.
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/devenir-prestataire"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-all hover:bg-brand-dark"
            >
              Envoyer ma demande de prestataire
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const pubs = publicationsDe(p.slug);
  const brouillons = brouillonsDe(p.slug);
  const stats = getStatsPrestataire(p.slug);
  const likes = pubs.reduce((n, x) => n + x.likes, 0);
  const formuleInfo = FORMULES_ABONNEMENT.find((f) => f.id === ABONNEMENT_CURRENT.formule);

  return (
    <div className="space-y-6 pb-10">
      {/* 1. En-tête simple et aéré style habitant */}
      <PageHeader
        title="Mon espace prestataire"
        subtitle="Gérez vos publications et suivez votre visibilité à Boma."
      />

      {/* 2. Barre d'onglets horizontale simple */}
      <EspaceNav />

      {/* 3. Carte de l'organisation (style simple et moderne comme profil habitant) */}
      <section className="rounded-2xl border border-black/[0.08] bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <Avatar name={p.nom} size="md" />
            <div className="min-w-0">
              <h2 className="flex items-center gap-1.5 text-base font-bold text-ink">
                <span className="truncate">{p.nom}</span>
                {p.verifie && <VerifiedBadge />}
              </h2>
              <p className="text-xs text-muted">
                {categoryLabel(p.categorie)} · Boma
              </p>
            </div>
          </div>

          {/* Statut abonnement épuré */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Abonnement actif ({ABONNEMENT_CURRENT.joursRestants}j restants)
            </span>
            <Link
              href="/espace/abonnement"
              className="text-xs font-semibold text-brand hover:underline"
            >
              Gérer
            </Link>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted">{p.description}</p>
      </section>

      {/* 4. Statistiques simples (4 cartes blanches douces style habitant) */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {/* Abonnés */}
        <div className="rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-muted">
            <Users className="size-4 text-brand" />
            <span className="text-xs font-medium">Abonnés</span>
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-ink tabular-nums">
            {formatCount(p.abonnes)}
          </p>
          <p className="mt-0.5 text-[11px] text-emerald-600 font-medium">
            +{stats.nouveauxAbonnes7j} cette semaine
          </p>
        </div>

        {/* Vues totales */}
        <div className="rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-muted">
            <Eye className="size-4 text-purple-600" />
            <span className="text-xs font-medium">Vues</span>
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-ink tabular-nums">
            {formatCount(stats.vuesTotales)}
          </p>
          <p className="mt-0.5 text-[11px] text-muted">
            Sur {pubs.length} publications
          </p>
        </div>

        {/* J'aime */}
        <div className="rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-muted">
            <Heart className="size-4 text-rose-500" />
            <span className="text-xs font-medium">J’aime</span>
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-ink tabular-nums">
            {formatCount(likes)}
          </p>
          <p className="mt-0.5 text-[11px] text-brand font-medium">
            Taux : {stats.tauxEngagement}
          </p>
        </div>

        {/* Clics liens */}
        <div className="rounded-2xl border border-black/[0.08] bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 text-muted">
            <Share2 className="size-4 text-emerald-600" />
            <span className="text-xs font-medium">Clics reçus</span>
          </div>
          <p className="mt-2 text-2xl font-bold tracking-tight text-ink tabular-nums">
            {formatCount(stats.clicsLiensTotal)}
          </p>
          <p className="mt-0.5 text-[11px] text-muted">
            WhatsApp & Réseaux
          </p>
        </div>
      </section>

      {/* 5. Bouton d'action rapide style habitant */}
      <div className="flex items-center justify-between rounded-2xl border border-brand/20 bg-brand-soft p-4">
        <div>
          <h3 className="text-sm font-bold text-ink">Une information à partager à Boma ?</h3>
          <p className="text-xs text-muted">Publiez une annonce officielle, un journal, une vidéo ou un direct.</p>
        </div>
        <Link
          href="/espace/publier"
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-brand px-5 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-all hover:bg-brand-dark hover:shadow-[0_6px_20px_rgba(0,113,227,0.42)] active:scale-95"
        >
          <Plus className="size-4" />
          <span>Publier</span>
        </Link>
      </div>

      {/* 6. Alertes brouillons (si présents) */}
      {brouillons.length > 0 && (
        <div className="flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
          <span>
            Vous avez <strong>{brouillons.length} brouillon(s)</strong> en cours de rédaction.
          </span>
          <Link href="/espace/publications" className="font-semibold underline">
            Voir mes brouillons
          </Link>
        </div>
      )}

      {/* 7. Dernières publications (affiche simplement les cartes de publication comme dans le fil) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-ink">Mes publications récentes</h3>
          <Link
            href="/espace/publications"
            className="text-xs font-semibold text-brand hover:underline"
          >
            Voir tout ({pubs.length})
          </Link>
        </div>

        {pubs.length === 0 ? (
          <EmptyState
            title="Aucune publication pour le moment"
            text="Créez votre première annonce ou vidéo pour la diffuser à Boma."
          />
        ) : (
          <div className="grid gap-3.5 sm:grid-cols-2">
            {pubs.slice(0, 4).map((pub) => (
              <PublicationCard key={pub.id} pub={pub} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
