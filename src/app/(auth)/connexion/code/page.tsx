import type { Metadata } from "next";
import { AuthHeading } from "@/components/auth/auth-heading";
import { CodeLoginForm } from "@/components/auth/code-login-form";

export const metadata: Metadata = { title: "Connexion par code" };

export const instant = false;

export default function ConnexionCodePage() {
  return (
    <>
      <AuthHeading
        title="Connexion par code"
        subtitle="Recevez un code de connexion sur votre téléphone ou votre e-mail."
      />
      <CodeLoginForm />
    </>
  );
}
