"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Plus, User, X, MapPin } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { QUARTIERS } from "@/lib/constants";
import { AuthHeading } from "../auth-heading";
import { StepHeader } from "./step-header";
import type { StepProps } from "./types";

const MAX_AVATAR_BYTES = 3 * 1024 * 1024;

type Errors = { displayName?: string; quartier?: string; age?: string; avatar?: string };

export function StepProfile({
  data,
  patch,
  onNext,
  onBack,
}: StepProps & { onNext: () => void; onBack: () => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Errors>({});

  function setAvatar(file: File | null) {
    if (data.avatarPreview) URL.revokeObjectURL(data.avatarPreview);
    patch({ avatar: file, avatarPreview: file ? URL.createObjectURL(file) : null });
  }

  function onPickFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrors((s) => ({ ...s, avatar: "Choisissez une image (PNG ou JPG)." }));
      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      setErrors((s) => ({ ...s, avatar: "Image trop lourde (3 Mo maximum)." }));
      return;
    }
    setErrors((s) => ({ ...s, avatar: undefined }));
    setAvatar(file);
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (data.displayName.trim().length < 2) next.displayName = "Entrez votre nom (2 caractères minimum).";
    if (!data.quartier) next.quartier = "Choisissez votre quartier.";
    if (!data.ageConfirmed) next.age = "Cette confirmation est nécessaire pour continuer.";
    setErrors(next);
    if (Object.keys(next).length === 0) onNext();
  }

  return (
    <>
      <StepHeader step={2} label="Profil" onBack={onBack} />
      <AuthHeading title="Votre profil" subtitle="Comment les habitants doivent-ils vous voir ?" />

      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        {/* Photo (facultative) */}
        <div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              aria-label="Ajouter une photo de profil"
              className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-brand/40 bg-white text-brand transition-colors hover:bg-brand-soft"
            >
              {data.avatarPreview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={data.avatarPreview} alt="Votre photo de profil" className="size-full object-cover" />
              ) : (
                <Plus className="size-6" aria-hidden />
              )}
            </button>
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="text-sm font-semibold text-brand hover:underline"
              >
                {data.avatar ? "Changer la photo" : "Ajouter une photo"}
              </button>
              <p className="text-[13px] text-muted">Facultatif</p>
              {data.avatar && (
                <button
                  type="button"
                  onClick={() => setAvatar(null)}
                  className="mt-1 inline-flex items-center gap-1 text-[13px] text-muted hover:text-live"
                >
                  <X className="size-3.5" aria-hidden /> Retirer
                </button>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg"
              onChange={onPickFile}
              className="hidden"
              tabIndex={-1}
            />
          </div>
          {errors.avatar && <FieldError>{errors.avatar}</FieldError>}
        </div>

        <Field
          label="Nom affiché"
          icon={User}
          type="text"
          autoComplete="nickname"
          maxLength={40}
          placeholder="Ex. : Marie K."
          value={data.displayName}
          onChange={(e) => patch({ displayName: e.target.value })}
          error={errors.displayName}
        />

        <Select
          label="Quartier de Boma"
          icon={MapPin}
          placeholder="Choisir un quartier"
          value={data.quartier}
          onChange={(e) => patch({ quartier: e.target.value })}
          error={errors.quartier}
        >
          {QUARTIERS.map((q) => (
            <option key={q} value={q}>
              {q}
            </option>
          ))}
        </Select>

        <div>
          <Checkbox
            checked={data.ageConfirmed}
            onChange={(v) => patch({ ageConfirmed: v })}
            invalid={Boolean(errors.age)}
          >
            Je confirme avoir au moins l’âge minimum requis pour utiliser BomaNews.
          </Checkbox>
          {errors.age && <FieldError>{errors.age}</FieldError>}
        </div>

        <button type="submit" className={buttonStyles("primary")}>
          Continuer
        </button>
      </form>
    </>
  );
}
