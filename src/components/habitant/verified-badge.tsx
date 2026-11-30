import { BadgeCheck } from "lucide-react";

export function VerifiedBadge({ className = "size-4" }: { className?: string }) {
  return (
    <BadgeCheck
      className={`${className} shrink-0 fill-brand text-white`}
      role="img"
      aria-label="Prestataire vérifié"
    />
  );
}
