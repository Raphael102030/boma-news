import { Suspense } from "react";
import type { Metadata } from "next";
import { Video } from "lucide-react";
import { PageHeader, PageSkeleton } from "@/components/habitant/page-header";
import { EspaceNav } from "@/components/prestataire/espace-nav";
import { PublicationForm } from "@/components/prestataire/publication-form";
import { ABONNEMENT_CURRENT, getBrouillon, getCurrentPrestataire } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Nouvelle publication" };

export const instant = false;

type SearchParams = Promise<{ brouillon?: string }>;

async function PublierContent({ searchParams }: { searchParams: SearchParams }) {
  const { brouillon } = await searchParams;
  const p = getCurrentPrestataire();
  if (!p) return null;

  const initial = brouillon ? getBrouillon(brouillon) : undefined;
  const own = initial && initial.auteur === p.slug ? initial : undefined;

  return (
    <div className="space-y-6">
      {/* Rappel des formats de diffusion */}
      <div className="flex items-start gap-3 rounded-2xl border border-black/[0.08] bg-white p-4 text-xs text-ink shadow-xs sm:text-sm">
        <Video className="size-5 shrink-0 text-brand" />
        <p className="leading-relaxed">
          <strong>Règle de diffusion BomaNews :</strong> Vos vidéos courtes (environ 2 min) sont idéales pour annoncer un événement ou présenter une offre. Pour les formats longs, ajoutez le lien de votre chaîne YouTube ou page Facebook.
        </p>
      </div>

      <div className="rounded-3xl border border-black/[0.08] bg-white p-6 shadow-xs sm:p-8">
        <PublicationForm
          key={own?.id ?? "nouveau"}
          prestataireSlug={p.slug}
          categorieParDefaut={p.categorie}
          liensProfil={p.liens}
          initial={own}
        />
      </div>
    </div>
  );
}

export default function EspacePublierPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="space-y-6 pb-10">
      <PageHeader
        title="Créer une publication"
        subtitle="Diffusez vos annonces, radios, vidéos ou événements auprès de Boma."
      />
      <EspaceNav />
      <div className="mx-auto max-w-2xl">
        <Suspense fallback={<PageSkeleton />}>
          <PublierContent searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
