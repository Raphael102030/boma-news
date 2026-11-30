import type { Metadata } from "next";
import { PageHeader } from "@/components/habitant/page-header";
import { AbonnementView } from "@/components/prestataire/abonnement-view";
import { EspaceNav } from "@/components/prestataire/espace-nav";

export const metadata: Metadata = { title: "Abonnement & Mobile Money" };

export const instant = false;

export default function EspaceAbonnementPage() {
  return (
    <div className="space-y-6 pb-10">
      <PageHeader
        title="Abonnement & Paiement"
        subtitle="Paiement direct et sécurisé par Mobile Money (M-Pesa, Orange Money, Airtel Money)."
      />
      <EspaceNav />
      <AbonnementView />
    </div>
  );
}
