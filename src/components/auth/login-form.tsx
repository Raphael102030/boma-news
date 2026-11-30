"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AtSign, KeyRound, Loader2, Lock } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { PasswordToggle } from "@/components/ui/password-toggle";
import { isValidIdentifier, loginHabitant } from "@/lib/auth";

type Errors = { identifier?: string; password?: string; form?: string };

export function LoginForm() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (!identifier.trim()) next.identifier = "Saisissez votre téléphone ou votre e-mail.";
    else if (!isValidIdentifier(identifier))
      next.identifier = "Entrez un numéro (+243 8x xxx xxxx) ou un e-mail valide.";
    if (!password) next.password = "Saisissez votre mot de passe.";
    return next;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    try {
      const result = await loginHabitant({ identifier: identifier.trim(), password });
      if (!result.ok) {
        setErrors({ form: result.message });
        return;
      }
      router.push("/fil");
    } catch {
      setErrors({ form: "Connexion impossible pour le moment. Réessayez." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
      <Field
        label="Téléphone ou e-mail"
        icon={AtSign}
        name="identifier"
        type="text"
        inputMode="email"
        autoComplete="username"
        placeholder="nom@exemple.com"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
        error={errors.identifier}
      />

      <Field
        label="Mot de passe"
        icon={Lock}
        name="password"
        type={showPassword ? "text" : "password"}
        autoComplete="current-password"
        placeholder="Saisissez votre mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        labelAside={
          <Link
            href="/mot-de-passe-oublie"
            className="text-[13px] font-medium text-brand hover:underline"
          >
            Mot de passe oublié ?
          </Link>
        }
        trailing={<PasswordToggle shown={showPassword} onToggle={() => setShowPassword((v) => !v)} />}
      />

      {errors.form && (
        <p role="alert" className="rounded-xl bg-live/10 px-4 py-3 text-[13px] text-live">
          {errors.form}
        </p>
      )}

      <button type="submit" disabled={loading} className={buttonStyles("primary")}>
        {loading && <Loader2 className="size-[18px] animate-spin" aria-hidden />}
        {loading ? "Connexion…" : "Se connecter"}
      </button>

      <div className="flex items-center gap-3" role="separator" aria-label="ou">
        <span className="h-px flex-1 bg-black/10" />
        <span className="text-[13px] text-muted">ou</span>
        <span className="h-px flex-1 bg-black/10" />
      </div>

      <Link href="/connexion/code" className={buttonStyles("secondary")}>
        <KeyRound className="size-[18px]" aria-hidden />
        Connexion par code
      </Link>

      <p className="pt-1 text-center text-sm text-muted">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="font-semibold text-brand hover:underline">
          Créer un compte
        </Link>
      </p>
    </form>
  );
}
