import type { Metadata } from "next";
import Link from "next/link";
import {
  Bell,
  Bookmark,
  ChevronRight,
  LogOut,
  Settings,
  Store,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Avatar } from "@/components/habitant/avatar";
import { SavedCount } from "@/components/habitant/saved-count";
import { buttonStyles } from "@/components/ui/button";
import { CURRENT_USER, PRESTATAIRES } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Mon profil" };

export const instant = false;

type Row = { label: string; icon: LucideIcon; href?: string };

const ROWS: Row[] = [
  { label: "Mes suivis", icon: UserCheck, href: "/suivis" },
  { label: "Enregistrés", icon: Bookmark, href: "/enregistres" },
  { label: "Notifications", icon: Bell, href: "/notifications" },
  { label: "Paramètres", icon: Settings, href: "/parametres" },
];

const rowClasses = "flex h-14 items-center gap-3 px-4";

export default function MoiPage() {
  const nbSuivis = CURRENT_USER.suivis.length;

  return (
    <>
      {/* Bannière profil style réseau social */}
      <div className="overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-xs">
        {/* Cover sobre unie (sans linear-gradient) */}
        <div className="h-24 bg-brand sm:h-32" />

        {/* Avatar + nom */}
        <div className="px-4 pb-5 sm:px-6">
          <div className="-mt-10 flex flex-wrap items-end justify-between gap-3">
            <div className="rounded-2xl border-4 border-white bg-white shadow-sm">
              <Avatar name={CURRENT_USER.nom} size="lg" />
            </div>
            <Link
              href="/connexion"
              className="mb-1 flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-medium text-muted shadow-xs transition-colors hover:text-live"
            >
              <LogOut className="size-3.5" aria-hidden />
              Déconnexion
            </Link>
          </div>

          <h1 className="mt-3 text-xl font-bold tracking-tight text-ink">{CURRENT_USER.nom}</h1>
          <p className="mt-0.5 text-[13px] text-muted">
            Quartier {CURRENT_USER.quartier} · Boma
          </p>

          {/* Stats */}
          <dl className="mt-4 flex gap-6">
            <div>
              <dd className="text-lg font-bold text-ink">{nbSuivis}</dd>
              <dt className="text-[12px] text-muted">Abonnements</dt>
            </div>
            <div className="border-l border-black/10 pl-6">
              <dd className="text-lg font-bold text-ink">
                <SavedCount />
              </dd>
              <dt className="text-[12px] text-muted">Enregistrés</dt>
            </div>
          </dl>
        </div>
      </div>

      <section className="mt-4 space-y-4 pb-6">
        {/* Liens rapides */}
        <ul className="divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-xs">
          {ROWS.map(({ label, icon: Icon, href }) => (
            <li key={label}>
              {href ? (
                <Link href={href} className={`${rowClasses} transition-colors hover:bg-surface/60`}>
                  <span className="flex size-8 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="flex-1 text-[15px] font-medium">{label}</span>
                  <ChevronRight className="size-4 text-muted" aria-hidden />
                </Link>
              ) : (
                <div className={`${rowClasses} opacity-60`} aria-disabled="true">
                  <span className="flex size-8 items-center justify-center rounded-xl bg-surface text-muted">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="flex-1 text-[15px] font-medium">{label}</span>
                  <span className="rounded-full bg-surface px-2 py-0.5 text-[11px] font-medium text-muted">
                    Bientôt
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Chaînes suivies */}
        {nbSuivis > 0 && (
          <div className="rounded-2xl border border-black/[0.08] bg-white shadow-xs overflow-hidden">
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <h2 className="flex items-center gap-2 text-[14px] font-semibold">
                <Users className="size-4 text-brand" aria-hidden />
                Mes abonnements
              </h2>
              <Link href="/suivis" className="text-[12px] font-medium text-brand hover:underline">
                Voir tout
              </Link>
            </div>
            <div className="flex gap-3 overflow-x-auto px-4 pb-4 no-scrollbar">
              {PRESTATAIRES.filter((p) => CURRENT_USER.suivis.includes(p.slug)).map((p) => (
                <Link
                  key={p.slug}
                  href={`/prestataire/${p.slug}`}
                  className="flex flex-col items-center gap-1.5 shrink-0"
                >
                  <div className="rounded-full p-0.5 border-2 border-brand">
                    <div className="rounded-full bg-white p-0.5">
                      <Avatar name={p.nom} size="sm" />
                    </div>
                  </div>
                  <span className="w-14 truncate text-center text-[11px] font-medium text-ink">
                    {p.nom.split(" ")[0]}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Espace prestataire */}
        {CURRENT_USER.prestataire ? (
          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 text-ink shadow-xs">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Store className="size-5" aria-hidden />
            </span>
            <h2 className="mt-3 text-base font-bold text-ink">Mon Espace Studio</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Publiez, gérez vos brouillons et suivez vos statistiques.
            </p>
            <Link
              href="/espace"
              className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-opacity hover:opacity-90"
            >
              Ouvrir le Studio
            </Link>
          </div>
        ) : (
          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 text-ink shadow-xs">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Store className="size-5" aria-hidden />
            </span>
            <h2 className="mt-3 text-base font-bold text-ink">Devenir prestataire</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Publiez au nom de votre institution, radio, église ou commerce, et obtenez le badge vérifié.
            </p>
            <Link
              href="/devenir-prestataire"
              className={`${buttonStyles("primary")} mt-4`}
            >
              Commencer
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
