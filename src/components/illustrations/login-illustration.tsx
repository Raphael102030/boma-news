import Image from "next/image";

/**
 * Illustration de l’espace d’authentification (téléphone avec conversation).
 * Dimensions d’origine : 760 × 760, le composant reste fluide via className.
 */
export function LoginIllustration({ className }: { className?: string }) {
  return (
    <Image
      src="/chat-mockup.svg"
      alt="Aperçu de l’application BomaNews"
      width={760}
      height={760}
      priority
      className={className}
    />
  );
}
