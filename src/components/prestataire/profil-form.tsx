"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Facebook, Globe, MessageCircle, Youtube } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import type { Liens } from "@/lib/mock-data";
import { enregistrerProfilPrestataire, isValidUrl } from "@/lib/prestataire";
import { loadProfilLocal, saveProfilLocal } from "@/lib/prestataire-profil-store";

type Key = "description" | keyof Liens;
type Errors = Partial<Record<Key, string>>;

export function ProfilForm({
  slug,
  description,
  liens,
}: {
  slug: string;
  description: string;
  liens: Liens;
}) {
  const [values, setValues] = useState({
    description,
    facebook: liens.facebook ?? "",
    youtube: liens.youtube ?? "",
    whatsapp: liens.whatsapp ?? "",
    site: liens.site ?? "",
  });

  useEffect(() => {
    const stored = loadProfilLocal(slug);
    if (!stored) return;
    setValues({
      description: stored.description,
      facebook: stored.liens.facebook ?? "",
      youtube: stored.liens.youtube ?? "",
      whatsapp: stored.liens.whatsapp ?? "",
      site: stored.liens.site ?? "",
    });
  }, [slug]);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [submitError, setSubmitError] = useState<string>();

  const set = (key: Key) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSaved(false);
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found: Errors = {};
    if (values.description.trim().length < 20) found.description = "Décrivez votre activité en 20 caractères minimum.";
    for (const k of ["facebook", "youtube", "whatsapp", "site"] as const) {
      if (values[k].trim() && !isValidUrl(values[k])) found[k] = "Entrez un lien complet, commençant par https://";
    }
    setErrors(found);
    setSubmitError(undefined);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    const nextPayload = {
      description: values.description.trim(),
      liens: {
        facebook: values.facebook.trim() || undefined,
        youtube: values.youtube.trim() || undefined,
        whatsapp: values.whatsapp.trim() || undefined,
        site: values.site.trim() || undefined,
      },
    };
    try {
      const res = await enregistrerProfilPrestataire(nextPayload);
      if (!res.ok) {
        setSubmitError(res.message);
      } else {
        saveProfilLocal(slug, nextPayload);
        setSaved(true);
      }
    } catch {
      setSubmitError("Enregistrement impossible pour le moment. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Textarea
        label="Description"
        rows={4}
        maxLength={300}
        value={values.description}
        onChange={set("description")}
        error={errors.description}
      />
      <Field label="Page Facebook" icon={Facebook} type="url" inputMode="url" placeholder="https://facebook.com/…" value={values.facebook} onChange={set("facebook")} error={errors.facebook} />
      <Field label="Chaîne YouTube" icon={Youtube} type="url" inputMode="url" placeholder="https://youtube.com/…" value={values.youtube} onChange={set("youtube")} error={errors.youtube} />
      <Field label="Lien WhatsApp" icon={MessageCircle} type="url" inputMode="url" placeholder="https://wa.me/243…" value={values.whatsapp} onChange={set("whatsapp")} error={errors.whatsapp} />
      <Field label="Site web" icon={Globe} type="url" inputMode="url" placeholder="https://…" value={values.site} onChange={set("site")} error={errors.site} />

      {submitError && <FieldError>{submitError}</FieldError>}
      <p role="status" className="min-h-5 text-sm font-medium text-brand">
        {saved ? "Profil enregistré." : ""}
      </p>

      <button type="submit" disabled={loading} className={buttonStyles("primary")}>
        {loading ? "Enregistrement…" : "Enregistrer"}
      </button>
    </form>
  );
}
