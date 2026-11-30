import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type StepHeaderProps = {
  step: number;
  total?: number;
  label: string;
  onBack?: () => void;
  backHref?: string;
};

export function StepHeader({ step, total = 4, label, onBack, backHref }: StepHeaderProps) {
  const backClasses =
    "-ml-2 flex size-9 items-center justify-center rounded-xl text-ink transition-colors hover:bg-white";

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2">
        {backHref ? (
          <Link href={backHref} aria-label="Retour" className={backClasses}>
            <ArrowLeft className="size-5" aria-hidden />
          </Link>
        ) : (
          <button type="button" onClick={onBack} aria-label="Étape précédente" className={backClasses}>
            <ArrowLeft className="size-5" aria-hidden />
          </button>
        )}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-brand shadow-xs border border-black/5">
            Étape {step}/{total}
          </span>
          <p className="text-sm font-medium text-ink">{label}</p>
        </div>
      </div>

      <div
        className="mt-4 flex gap-1.5"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={step}
        aria-label={`Étape ${step} sur ${total}`}
      >
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-2 flex-1 rounded-full transition-colors ${
              i < step ? "bg-brand" : "bg-white border border-black/5 shadow-xs"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
