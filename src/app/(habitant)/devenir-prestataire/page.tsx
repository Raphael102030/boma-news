import type { Metadata } from "next";
import { DemandeWizard } from "@/components/prestataire/demande-wizard";

export const metadata: Metadata = { title: "Devenir prestataire" };

export const instant = false;

export default function DevenirPrestatairePage() {
  return (
    <div className="px-4 pb-10 pt-4 sm:px-6">
      <DemandeWizard />
    </div>
  );
}
