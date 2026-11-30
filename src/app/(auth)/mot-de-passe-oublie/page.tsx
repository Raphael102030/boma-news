import type { Metadata } from "next";
import { AuthHeading } from "@/components/auth/auth-heading";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = { title: "Mot de passe oublié" };

export const instant = false;

export default function MotDePasseOubliePage() {
  return (
    <>
      <AuthHeading
        title="Mot de passe oublié ?"
        subtitle="Indiquez votre téléphone ou e-mail, nous vous aidons à en créer un nouveau."
      />
      <ForgotPasswordForm />
    </>
  );
}
