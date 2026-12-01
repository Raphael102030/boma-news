import type { Metadata } from "next";
import { DemandeWizard } from "@/components/prestataire/demande-wizard";

export const metadata: Metadata = { title: "Devenir prestataire" };

export const instant = false;

export default function DevenirPrestatairePage() {
  return (
    <div className="pb-10 pt-1">
      <DemandeWizard />
    </div>
  );
}
