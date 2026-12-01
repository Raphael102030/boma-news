import type { Metadata } from "next";
import { Avatar } from "@/components/habitant/avatar";
import { categoryLabel } from "@/components/habitant/category-meta";
import { PageHeader } from "@/components/habitant/page-header";
import { VerifiedBadge } from "@/components/habitant/verified-badge";
import { EspaceNav } from "@/components/prestataire/espace-nav";
import { ProfilForm } from "@/components/prestataire/profil-form";
import { getCurrentPrestataire } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Profil organisation" };

export const instant = false;

export default function EspaceProfilPage() {
  const p = getCurrentPrestataire();
  if (!p) return null;

  return (
    <div className="space-y-6 pb-10">
      <PageHeader
        title="Profil de l’organisation"
        subtitle="Gérez votre description et les liens vers vos canaux (YouTube, Facebook, WhatsApp, etc.)."
      />

      <EspaceNav />

      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex items-center gap-4 rounded-2xl border border-black/[0.08] bg-white p-5 shadow-xs">
          <Avatar name={p.nom} size="md" />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-[15px] font-semibold text-ink">
              <span className="truncate">{p.nom}</span>
              {p.verifie && <VerifiedBadge />}
            </p>
            <p className="text-xs text-muted">{categoryLabel(p.categorie)} · Boma</p>
          </div>
          <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">
            Officiel
          </span>
        </div>

        <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-xs sm:p-8">
          <ProfilForm slug={p.slug} description={p.description} liens={p.liens} />
        </div>
      </div>
    </div>
  );
}
