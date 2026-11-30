import type { Metadata } from "next";
import { AuthHeading, MobileIllustrationSlot } from "@/components/auth/auth-heading";
import { LoginForm } from "@/components/auth/login-form";
import { LoginIllustration } from "@/components/illustrations/login-illustration";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Connectez-vous pour retrouver l’actualité de Boma.",
};

export const instant = false;

export default function ConnexionPage() {
  return (
    <>
      <MobileIllustrationSlot>
        <LoginIllustration className="h-auto w-40" />
      </MobileIllustrationSlot>
      <AuthHeading
        title="Bon retour !!"
        subtitle="Connectez-vous pour retrouver l’actualité de Boma."
      />
      <LoginForm />
    </>
  );
}
