import type { Metadata } from "next";
import { SignupWizard } from "@/components/auth/signup/signup-wizard";

export const metadata: Metadata = {
  title: "Créer un compte",
  description: "Créez votre compte BomaNews en quelques étapes.",
};

export const instant = false;

export default function InscriptionPage() {
  return <SignupWizard />;
}
