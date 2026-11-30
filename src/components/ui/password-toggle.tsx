import { Eye, EyeOff } from "lucide-react";

export function PasswordToggle({ shown, onToggle }: { shown: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={shown ? "Masquer le mot de passe" : "Afficher le mot de passe"}
      aria-pressed={shown}
      className="flex size-9 items-center justify-center rounded-xl text-muted transition-colors hover:text-ink"
    >
      {shown ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
    </button>
  );
}
