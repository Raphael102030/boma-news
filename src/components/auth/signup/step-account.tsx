"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AtSign, Lock } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { PasswordToggle } from "@/components/ui/password-toggle";
import { isValidIdentifier } from "@/lib/auth";
import { MIN_PASSWORD_LENGTH } from "@/lib/constants";
import { getPasswordStrength } from "@/lib/password";
import { AuthHeading } from "../auth-heading";
import { StepHeader } from "./step-header";
import type { StepProps } from "./types";

const STRENGTH_COLOR = { 1: "bg-live", 2: "bg-amber-500", 3: "bg-emerald-500" } as const;

export function StepAccount({ data, patch, onNext }: StepProps & { onNext: () => void }) {
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const strength = getPasswordStrength(data.password);

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!data.identifier.trim()) next.identifier = "Saisissez votre téléphone ou votre e-mail.";
    else if (!isValidIdentifier(data.identifier))
      next.identifier = "Entrez un numéro (+243 8x xxx xxxx) ou un e-mail valide.";
    if (data.password.length < MIN_PASSWORD_LENGTH)
      next.password = `Le mot de passe doit contenir au moins ${MIN_PASSWORD_LENGTH} caractères.`;
    setErrors(next);
    if (Object.keys(next).length === 0) onNext();
  }

  return (
    <>
      <StepHeader step={1} label="Compte" backHref="/connexion" />
      <AuthHeading
        title="Créer votre compte"
        subtitle="Un téléphone ou une adresse e-mail suffit pour commencer."
      />

      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        <Field
          label="Téléphone ou e-mail"
          icon={AtSign}
          type="text"
          inputMode="email"
          autoComplete="username"
          placeholder="+243 8x xxx xxxx"
          value={data.identifier}
          onChange={(e) => patch({ identifier: e.target.value })}
          error={errors.identifier}
        />

        <Field
          label="Mot de passe"
          icon={Lock}
          type={show ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Choisissez un mot de passe"
          value={data.password}
          onChange={(e) => patch({ password: e.target.value })}
          error={errors.password}
          trailing={<PasswordToggle shown={show} onToggle={() => setShow((v) => !v)} />}
          hint={
            <>
              <div className="flex items-center justify-between gap-3">
                <span>{MIN_PASSWORD_LENGTH} caractères minimum</span>
                {strength.level > 0 && (
                  <span aria-live="polite">
                    Force : <span className="font-medium text-ink">{strength.label}</span>
                  </span>
                )}
              </div>
              <div className="mt-2 flex gap-1.5" aria-hidden>
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={`h-1 flex-1 rounded-full transition-colors ${
                      strength.level >= n && strength.level > 0
                        ? STRENGTH_COLOR[strength.level as 1 | 2 | 3]
                        : "bg-white border border-black/5"
                    }`}
                  />
                ))}
              </div>
            </>
          }
        />

        <button type="submit" className={buttonStyles("primary")}>
          Continuer
        </button>

        <p className="text-center text-sm text-muted">
          Déjà inscrit ?{" "}
          <Link href="/connexion" className="font-semibold text-brand hover:underline">
            Se connecter
          </Link>
        </p>
      </form>
    </>
  );
}
