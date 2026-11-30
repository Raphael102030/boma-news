import type { CategoryId } from "@/lib/constants";
import type { LegalDocId } from "@/lib/legal";

export type SignupData = {
  // Étape 1 — Compte
  identifier: string;
  password: string;
  // Étape 2 — Profil
  displayName: string;
  quartier: string;
  ageConfirmed: boolean;
  avatar: File | null;
  avatarPreview: string | null; // URL locale (blob) pour l’aperçu
  // Étape 3 — Centres d’intérêt
  interests: CategoryId[];
  // Étape 4 — Conditions
  readDocs: LegalDocId[];
  acceptedDocs: LegalDocId[];
  receiveNews: boolean;
};

export type StepProps = {
  data: SignupData;
  patch: (changes: Partial<SignupData>) => void;
};
