import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { AlertCircle, type LucideIcon } from "lucide-react";

export type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className"> & {
  label: string;
  icon: LucideIcon;
  error?: string;
  /** Texte d’aide sous le champ (masqué quand il y a une erreur) */
  hint?: ReactNode;
  /** Élément à droite de l’étiquette (ex. « Mot de passe oublié ? ») */
  labelAside?: ReactNode;
  /** Élément dans le champ, à droite (ex. bouton afficher/masquer) */
  trailing?: ReactNode;
};

export const inputClasses = (error?: string, withTrailing = false) =>
  `h-12 w-full rounded-2xl border bg-white pl-11 text-[15px] text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-4 ${
    withTrailing ? "pr-12" : "pr-4"
  } ${
    error
      ? "border-live focus:ring-live/15"
      : "border-black/10 focus:border-brand focus:ring-brand/15"
  }`;

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] text-live">
      <AlertCircle className="size-3.5 shrink-0" aria-hidden />
      {children}
    </p>
  );
}

export function Field({
  label,
  icon: Icon,
  error,
  hint,
  labelAside,
  trailing,
  id,
  ...props
}: FieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={inputId} className="text-sm font-medium text-ink">
          {label}
        </label>
        {labelAside}
      </div>

      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted"
          aria-hidden
        />
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={inputClasses(error, Boolean(trailing))}
          {...props}
        />
        {trailing && <div className="absolute right-1.5 top-1/2 -translate-y-1/2">{trailing}</div>}
      </div>

      {error ? (
        <FieldError id={errorId}>{error}</FieldError>
      ) : hint ? (
        <div id={hintId} className="mt-1.5 text-[13px] text-muted">
          {hint}
        </div>
      ) : null}
    </div>
  );
}
