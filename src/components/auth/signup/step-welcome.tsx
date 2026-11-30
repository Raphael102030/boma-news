import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { AuthHeading } from "../auth-heading";

export function StepWelcome() {
  return (
    <div className="text-center">
      <span className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-brand-soft text-brand">
        <CheckCircle2 className="size-10" strokeWidth={1.75} aria-hidden />
      </span>
      <AuthHeading
        title="Bienvenue sur BomaNews"
        subtitle="Votre compte est créé. Découvrez l’actualité officielle de Boma."
      />
      <Link href="/fil" className={`${buttonStyles("primary")} mt-8`}>
        Découvrir le fil de Boma
      </Link>
    </div>
  );
}
