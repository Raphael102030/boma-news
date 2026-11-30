"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowLeft, AtSign, Loader2, ShieldCheck } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Field, FieldError, inputClasses } from "@/components/ui/field";
import { isValidIdentifier, requestLoginCode, verifyLoginCode } from "@/lib/auth";

export function CodeLoginForm() {
  const router = useRouter();
  const [stage, setStage] = useState<"identifier" | "code">("identifier");
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);

  async function sendCode(e?: FormEvent) {
    e?.preventDefault();
    if (!isValidIdentifier(identifier)) {
      setError("Entrez un numéro (+243 8x xxx xxxx) ou un e-mail valide.");
      return;
    }
    setError(undefined);
    setLoading(true);
    const res = await requestLoginCode({ identifier: identifier.trim() }).catch(() => null);
    setLoading(false);
    if (!res?.ok) return setError(res?.message ?? "Envoi impossible. Réessayez.");
    setCode("");
    setStage("code");
  }

  async function checkCode(e: FormEvent) {
    e.preventDefault();
    if (code.length !== 6) {
      setError("Le code contient 6 chiffres.");
      return;
    }
    setError(undefined);
    setLoading(true);
    const res = await verifyLoginCode({ identifier: identifier.trim(), code }).catch(() => null);
    setLoading(false);
    if (!res?.ok) return setError(res?.message ?? "Code incorrect. Réessayez.");
    router.push("/fil");
  }

  return (
    <div className="mt-8">
      {stage === "identifier" ? (
        <form onSubmit={sendCode} noValidate className="space-y-5">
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
            Recevoir le code
          </button>
        </form>
      ) : (
        <form onSubmit={checkCode} noValidate className="space-y-5">
          <p className="text-sm text-muted">
            Code envoyé à <span className="font-medium text-ink">{identifier.trim()}</span>.
          </p>
          <div>
            <label htmlFor="code" className="mb-1.5 block text-sm font-medium text-ink">
              Code à 6 chiffres
            </label>
            <div className="relative">
              <ShieldCheck
                className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-muted"
                aria-hidden
              />
              <input
                id="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="000000"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                aria-invalid={error ? true : undefined}
                className={`${inputClasses(error)} text-lg font-semibold tracking-[0.4em]`}
              />
            </div>
            {error && <FieldError>{error}</FieldError>}
          </div>
          <button type="submit" disabled={loading} className={buttonStyles("primary")}>
            {loading && <Loader2 className="size-[18px] animate-spin" aria-hidden />}
            Se connecter
          </button>
          <button
            type="button"
            onClick={() => sendCode()}
            disabled={loading}
            className="w-full text-center text-sm font-medium text-brand hover:underline disabled:opacity-60"
          >
            Renvoyer le code
          </button>
        </form>
      )}

      <Link
        href="/connexion"
        className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-muted hover:text-ink"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Se connecter avec un mot de passe
      </Link>
    </div>
  );
}
