"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Facebook,
  FileText,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Store,
  Upload,
  User,
  X,
  Youtube,
} from "lucide-react";
import { AuthHeading } from "@/components/auth/auth-heading";
import { StepHeader } from "@/components/auth/signup/step-header";
import { categoryLabel } from "@/components/habitant/category-meta";
import { buttonStyles } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { isValidEmail, isValidPhone } from "@/lib/auth";
import { CATEGORIES, type CategoryId } from "@/lib/constants";
import { envoyerDemandePrestataire, isValidUrl } from "@/lib/prestataire";

type Data = {
  nom: string;
  categorie: CategoryId | "";
  description: string;
  responsable: string;
  telephone: string;
  email: string;
  facebook: string;
  youtube: string;
  whatsapp: string;
  site: string;
  justificatif: File | null;
  certifie: boolean;
};

type Errors = Partial<Record<keyof Data, string>>;

const INITIAL: Data = {
  nom: "",
  categorie: "",
  description: "",
  responsable: "",
  telephone: "",
  email: "",
  facebook: "",
  youtube: "",
  whatsapp: "",
  site: "",
  justificatif: null,
  certifie: false,
};

const MAX_DOC_BYTES = 5 * 1024 * 1024;
const DOC_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const LINK_ERROR = "Entrez un lien complet, commençant par https://";

const STEPS = [
  { label: "Organisation", title: "Votre organisation", subtitle: "Présentez la structure au nom de laquelle vous publierez." },
  { label: "Contact", title: "Contact et liens", subtitle: "Comment les habitants et l’équipe BomaNews peuvent vous joindre." },
  { label: "Justificatif", title: "Justificatif", subtitle: "Un document officiel permet d’obtenir le badge vérifié." },
  { label: "Récapitulatif", title: "Récapitulatif", subtitle: "Vérifiez vos informations avant d’envoyer." },
] as const;

function validate(step: number, d: Data): Errors {
  const e: Errors = {};
  if (step === 1) {
    if (d.nom.trim().length < 3) e.nom = "Entrez le nom de votre organisation (3 caractères minimum).";
    if (!d.categorie) e.categorie = "Choisissez une rubrique.";
    if (d.description.trim().length < 20) e.description = "Décrivez votre activité en 20 caractères minimum.";
  }
  if (step === 2) {
    if (d.responsable.trim().length < 2) e.responsable = "Entrez le nom du responsable.";
    if (!isValidPhone(d.telephone)) e.telephone = "Entrez un numéro valide (ex. : 0812345678).";
    if (d.email.trim() && !isValidEmail(d.email)) e.email = "Adresse e-mail invalide.";
    for (const k of ["facebook", "youtube", "whatsapp", "site"] as const) {
      if (d[k].trim() && !isValidUrl(d[k])) e[k] = LINK_ERROR;
    }
  }
  if (step === 3 && !d.justificatif) e.justificatif = "Ajoutez un justificatif pour continuer.";
  if (step === 4 && !d.certifie) e.certifie = "Cette confirmation est nécessaire pour envoyer la demande.";
  return e;
}

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} Mo` : `${Math.max(1, Math.round(bytes / 1024))} Ko`;

export function DemandeWizard() {
  const [step, setStep] = useState(1); // 1 à 4 ; 5 = demande envoyée
  const [data, setData] = useState<Data>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string>();

  const fileRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  /** Met à jour des champs et efface leurs erreurs. */
  const patch = (changes: Partial<Data>) => {
    setData((d) => ({ ...d, ...changes }));
    setErrors((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(changes) as (keyof Data)[]) delete next[k];
      return next;
    });
  };

  const go = (next: number) => {
    setErrors({});
    setSubmitError(undefined);
    setStep(next);
  };

  // À chaque changement d’étape : retour en haut + focus (clavier / lecteur d’écran)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    containerRef.current?.focus();
  }, [step]);

  function onPickFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!DOC_TYPES.includes(file.type)) {
      setErrors((s) => ({ ...s, justificatif: "Formats acceptés : PDF, JPG ou PNG." }));
      return;
    }
    if (file.size > MAX_DOC_BYTES) {
      setErrors((s) => ({ ...s, justificatif: "Fichier trop lourd (5 Mo maximum)." }));
      return;
    }
    patch({ justificatif: file });
  }

  async function submit() {
    if (!data.categorie || !data.justificatif) return;
    setSubmitError(undefined);
    setLoading(true);
    try {
      const res = await envoyerDemandePrestataire({
        nom: data.nom.trim(),
        categorie: data.categorie,
        description: data.description.trim(),
        responsable: data.responsable.trim(),
        telephone: data.telephone.trim(),
        email: data.email.trim() || undefined,
        liens: {
          facebook: data.facebook.trim() || undefined,
          youtube: data.youtube.trim() || undefined,
          whatsapp: data.whatsapp.trim() || undefined,
          site: data.site.trim() || undefined,
        },
        justificatif: data.justificatif,
      });
      if (!res.ok) {
        setSubmitError(res.message);
        return;
      }
      go(5);
    } catch {
      setSubmitError("Envoi impossible pour le moment. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate(step, data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    if (step < 4) go(step + 1);
    else void submit();
  }

  if (step === 5) {
    return (
      <div ref={containerRef} tabIndex={-1} className="mx-auto max-w-sm pt-10 text-center outline-none">
        <span className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CheckCircle2 className="size-10" strokeWidth={1.75} aria-hidden />
        </span>
        <AuthHeading
          title="Demande envoyée"
          subtitle="Nous examinons vos informations et votre justificatif. Vous serez prévenu dès que votre demande aura été traitée."
        />
        <Link href="/moi" className={`${buttonStyles("primary")} mt-8`}>
          Retour à mon profil
        </Link>
      </div>
    );
  }

  const meta = STEPS[step - 1];

  const recap: { label: string; value: string; step: number }[] = [
    { label: "Organisation", value: data.nom.trim(), step: 1 },
    { label: "Rubrique", value: data.categorie ? categoryLabel(data.categorie) : "", step: 1 },
    { label: "Responsable", value: data.responsable.trim(), step: 2 },
    { label: "Téléphone", value: data.telephone.trim(), step: 2 },
    { label: "Justificatif", value: data.justificatif?.name ?? "", step: 3 },
  ];

  return (
    <div ref={containerRef} tabIndex={-1} className="outline-none">
      <StepHeader
        step={step}
        label={meta.label}
        backHref={step === 1 ? "/moi" : undefined}
        onBack={step > 1 ? () => go(step - 1) : undefined}
      />
      <AuthHeading title={meta.title} subtitle={meta.subtitle} />

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
        {step === 1 && (
          <>
            <Field
              label="Nom de l’organisation"
              icon={Store}
              type="text"
              maxLength={60}
              placeholder="Ex. : Radio Boma FM"
              value={data.nom}
              onChange={(e) => patch({ nom: e.target.value })}
              error={errors.nom}
            />
            <Select
              label="Rubrique"
              icon={Store}
              placeholder="Choisir une rubrique"
              value={data.categorie}
              onChange={(e) => patch({ categorie: e.target.value as CategoryId })}
              error={errors.categorie}
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </Select>
            <Textarea
              label="Description"
              rows={4}
              maxLength={300}
              placeholder="Que publiez-vous pour les habitants de Boma ?"
              value={data.description}
              onChange={(e) => patch({ description: e.target.value })}
              error={errors.description}
            />
          </>
        )}

        {step === 2 && (
          <>
            <Field
              label="Nom du responsable"
              icon={User}
              type="text"
              autoComplete="name"
              maxLength={60}
              value={data.responsable}
              onChange={(e) => patch({ responsable: e.target.value })}
              error={errors.responsable}
            />
            <Field
              label="Téléphone"
              icon={Phone}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0812345678"
              value={data.telephone}
              onChange={(e) => patch({ telephone: e.target.value })}
              error={errors.telephone}
            />
            <Field
              label="E-mail (facultatif)"
              icon={Mail}
              type="email"
              autoComplete="email"
              value={data.email}
              onChange={(e) => patch({ email: e.target.value })}
              error={errors.email}
            />
            <p className="pt-1 text-sm font-semibold">Vos liens (facultatif)</p>
            <Field
              label="Page Facebook"
              icon={Facebook}
              type="url"
              inputMode="url"
              placeholder="https://facebook.com/…"
              value={data.facebook}
              onChange={(e) => patch({ facebook: e.target.value })}
              error={errors.facebook}
            />
            <Field
              label="Chaîne YouTube"
              icon={Youtube}
              type="url"
              inputMode="url"
              placeholder="https://youtube.com/…"
              value={data.youtube}
              onChange={(e) => patch({ youtube: e.target.value })}
              error={errors.youtube}
            />
            <Field
              label="Lien WhatsApp"
              icon={MessageCircle}
              type="url"
              inputMode="url"
              placeholder="https://wa.me/243…"
              value={data.whatsapp}
              onChange={(e) => patch({ whatsapp: e.target.value })}
              error={errors.whatsapp}
            />
            <Field
              label="Site web"
              icon={Globe}
              type="url"
              inputMode="url"
              placeholder="https://…"
              value={data.site}
              onChange={(e) => patch({ site: e.target.value })}
              error={errors.site}
            />
          </>
        )}

        {step === 3 && (
          <div>
            {data.justificatif ? (
              <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <FileText className="size-5" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-medium">{data.justificatif.name}</p>
                  <p className="text-[13px] text-muted">{formatSize(data.justificatif.size)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => patch({ justificatif: null })}
                  aria-label="Retirer le justificatif"
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface hover:text-live"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-brand/40 bg-brand-soft px-4 py-10 text-brand transition-colors hover:bg-brand-tint"
              >
                <Upload className="size-6" aria-hidden />
                <span className="text-[15px] font-semibold">Ajouter un document</span>
                <span className="text-[13px] text-muted">PDF, JPG ou PNG · 5 Mo maximum</span>
              </button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="application/pdf,image/jpeg,image/png"
              onChange={onPickFile}
              className="hidden"
              tabIndex={-1}
            />
            {errors.justificatif && <FieldError>{errors.justificatif}</FieldError>}
            <p className="mt-3 text-[13px] leading-relaxed text-muted">
              Joignez un document officiel de votre structure (attestation, carte, autorisation…). Il n’est
              jamais affiché aux habitants.
            </p>
          </div>
        )}

        {step === 4 && (
          <>
            <dl className="divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/10 bg-white">
              {recap.map((r) => (
                <div key={r.label} className="flex items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <dt className="text-[13px] text-muted">{r.label}</dt>
                    <dd className="truncate text-[15px] font-medium">{r.value || "—"}</dd>
                  </div>
                  <button
                    type="button"
                    onClick={() => go(r.step)}
                    className="shrink-0 text-sm font-semibold text-brand hover:underline"
                  >
                    Modifier
                  </button>
                </div>
              ))}
            </dl>
            <div>
              <Checkbox
                checked={data.certifie}
                onChange={(v) => patch({ certifie: v })}
                invalid={Boolean(errors.certifie)}
              >
                Je certifie que ces informations sont exactes et que je suis autorisé à publier au nom de
                cette organisation.
              </Checkbox>
              {errors.certifie && <FieldError>{errors.certifie}</FieldError>}
            </div>
            {submitError && <FieldError>{submitError}</FieldError>}
          </>
        )}

        <button type="submit" disabled={loading} className={buttonStyles("primary")}>
          {step < 4 ? "Continuer" : loading ? "Envoi en cours…" : "Envoyer ma demande"}
        </button>
      </form>
    </div>
  );
}
