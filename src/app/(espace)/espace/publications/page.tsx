import type { Metadata } from "next";
import { PageHeader } from "@/components/habitant/page-header";
import { EspaceNav } from "@/components/prestataire/espace-nav";
import { MesPublications, type Ligne } from "@/components/prestataire/mes-publications";
import { brouillonsDe, getCurrentPrestataire, publicationsDe } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Mes publications" };

export const instant = false;

export default function EspacePublicationsPage() {
  const p = getCurrentPrestataire();
  if (!p) return null;

  const publiees: Ligne[] = publicationsDe(p.slug).map((x) => ({
    id: x.id,
    titre: x.titre,
    type: x.type,
    categorie: x.categorie,
    depuis: x.depuis,
    vues: x.vues,
    likes: x.likes,
    commentaires: x.commentaires.length,
    lienExterne: x.lienExterne,
  }));
  const brouillons: Ligne[] = brouillonsDe(p.slug).map((b) => ({
    id: b.id,
    titre: b.titre,
    type: b.type,
    categorie: b.categorie,
    depuis: b.modifie,
  }));

  return (
    <div className="space-y-6 pb-10">
      <PageHeader
        title="Mes publications"
        subtitle="Gérez vos annonces, vidéos, directs et brouillons en cours."
      />

      <EspaceNav />

      <MesPublications publiees={publiees} brouillons={brouillons} />
    </div>
  );
}
