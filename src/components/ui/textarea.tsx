import { useId, type ReactNode, type TextareaHTMLAttributes } from "react";
import { FieldError } from "./field";

type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> & {
  label: string;
  error?: string;
  hint?: ReactNode;
  value: string;
};

/** Zone de texte moderne, avec compteur de caractères si `maxLength` est défini. */
export function Textarea({ label, error, hint, id, value, maxLength, rows = 5, ...props }: TextareaProps) {
  const autoId = useId();
  const textId = id ?? autoId;
  const errorId = `${textId}-error`;
  const hintId = `${textId}-hint`;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <label htmlFor={textId} className="text-sm font-medium text-ink">
          {label}
        </label>
        {maxLength && (
          <span className="text-xs tabular-nums text-muted" aria-hidden>
            {value.length}/{maxLength}
          </span>
        )}
      </div>
      <textarea
        id={textId}
        value={value}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={`w-full resize-y rounded-2xl border bg-white px-4 py-3 text-[15px] leading-relaxed text-ink placeholder:text-muted/70 shadow-xs transition-colors focus:outline-none focus:ring-4 ${
          error ? "border-live focus:ring-live/15" : "border-black/10 focus:border-brand focus:ring-brand/15"
        }`}
        {...props}
      />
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
