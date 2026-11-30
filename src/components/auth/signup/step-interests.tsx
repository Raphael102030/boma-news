"use client";

import { Check } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { CATEGORIES, MIN_INTERESTS, type CategoryId } from "@/lib/constants";
import { AuthHeading } from "../auth-heading";
import { StepHeader } from "./step-header";
import type { StepProps } from "./types";

export function StepInterests({
  data,
  patch,
  onNext,
  onBack,
}: StepProps & { onNext: () => void; onBack: () => void }) {
  const remaining = Math.max(0, MIN_INTERESTS - data.interests.length);

  function toggle(id: CategoryId) {
    patch({
      interests: data.interests.includes(id)
        ? data.interests.filter((i) => i !== id)
        : [...data.interests, id],
    });
  }

  return (
    <>
      <StepHeader step={3} label="Centres d’intérêt" onBack={onBack} />
      <AuthHeading
        title="Centres d’intérêt"
        subtitle={`Choisissez au moins ${MIN_INTERESTS} rubriques pour personnaliser votre fil.`}
      />

      <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Rubriques">
        {CATEGORIES.map(({ id, label }) => {
          const selected = data.interests.includes(id);
          return (
            <button
              key={id}
              type="button"
              aria-pressed={selected}
              onClick={() => toggle(id)}
              className={`inline-flex h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors ${
                selected
                  ? "border-brand bg-brand-soft text-brand"
                  : "border-black/10 bg-white text-ink hover:bg-surface"
              }`}
            >
              {selected && <Check className="size-4" strokeWidth={2.5} aria-hidden />}
              {label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-[13px] text-muted" aria-live="polite">
        {remaining > 0
          ? `Encore ${remaining} rubrique${remaining > 1 ? "s" : ""} à choisir.`
          : `${data.interests.length} rubriques choisies.`}
      </p>

      <button
        type="button"
        onClick={onNext}
        disabled={remaining > 0}
        className={`${buttonStyles("primary")} mt-8`}
      >
        Continuer
      </button>
    </>
  );
}
