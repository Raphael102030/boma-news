"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, AtSign, CheckCircle2, Loader2 } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { isValidIdentifier, requestPasswordReset } from "@/lib/auth";

export function ForgotPasswordForm() {
  const [identifier, setIdentifier] = useState("");
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValidIdentifier(identifier)) {
      setError("Entrez un numéro (+243 8x xxx xxxx) ou un e-mail valide.");
      return;
    }
    setError(undefined);
    setLoading(true);
    const res = await requestPasswordReset({ identifier: identifier.trim() }).catch(() => null);
    setLoading(false);
    if (!res?.ok) return setError(res?.message ?? "Envoi impossible. Réessayez.");
    setSent(true);
  }

  return (
    <div className="mt-8">
      {sent ? (
        <div role="status" className="rounded-2xl bg-brand-soft p-5 text-sm leading-relaxed">
          <CheckCircle2 className="mb-2 size-6 text-brand" aria-hidden />
          Si un compte existe pour <span className="font-semibold">{identifier.trim()}</span>, vous
          recevrez un message avec la marche à suivre.
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <Field
            label="Téléphone ou e-mail"
            icon={AtSign}
            type="text"
            inputMode="email"
            autoComplete="username"
            placeholder="nom@exemple.com"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            error={error}
          />
          <button type="submit" disabled={loading} className={buttonStyles("primary")}>
            {loading && <Loader2 className="size-[18px] animate-spin" aria-hidden />}
            Envoyer
          </button>
        </form>
      )}

      <Link
        href="/connexion"
        className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Retour à la connexion
      </Link>
    </div>
  );
}
