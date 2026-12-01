"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Film,
  Hash,
  ImageIcon,
  Info,
  Link2,
  MapPin,
  Megaphone,
  Newspaper,
  Pencil,
  Phone,
  Plus,
  Radio,
  Sparkles,
  Tag,
  Trash2,
  Upload,
  User,
  Video,
  X,
} from "lucide-react";
import { categoryLabel } from "@/components/habitant/category-meta";
import { Field, FieldError } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES, QUARTIERS, type CategoryId } from "@/lib/constants";
import type { Brouillon, Liens, PublicationType } from "@/lib/mock-data";
import {
  enregistrerPublication,
  isValidUrl,
  lienExterneDepuis,
} from "@/lib/prestataire";
import { loadProfilLocal } from "@/lib/prestataire-profil-store";

type LienItem = {
  id: string;
  label: string;
  url: string;
};

type Errors = {
  titre?: string;
  texte?: string;
  video?: string;
  liens?: string;
};

type Done = "publie" | "brouillon";

const STEPS = [
  { id: 1, label: "Format", title: "Format et rubrique" },
  { id: 2, label: "Contenu", title: "Contenu de la publication" },
  { id: 3, label: "Visibilité", title: "Hashtags et liens" },
  { id: 4, label: "Diffusion", title: "Vérification et envoi" },
] as const;

// Suggestions de hashtags populaires à Boma
const HASHTAGS_POPULAIRES = [
  "Boma",
  "Kalamu",
  "Nzadi",
  "Kabondo",
  "ActualiteBoma",
  "Commerce",
  "Evenement",
  "RadioBoma",
  "Opportunite",
  "JeunesseBoma",
];

const TYPES_ANNONCE = [
  { id: "info", label: "Information", icon: Info },
  { id: "urgent", label: "Urgent", icon: AlertTriangle },
  { id: "offre", label: "Offre / Promo", icon: Tag },
  { id: "evenement", label: "Événement", icon: Calendar },
];

const FORMATS: {
  id: PublicationType;
  label: string;
  desc: string;
  icon: typeof Newspaper;
}[] = [
  { id: "article", label: "Article", desc: "Texte & photos", icon: Newspaper },
  { id: "annonce", label: "Annonce", desc: "Avis & offres", icon: Megaphone },
  { id: "video", label: "Vidéo", desc: "Format vidéo court", icon: Video },
  { id: "direct", label: "Direct", desc: "Live & streaming", icon: Radio },
];

const PROFILE_LINK_LABELS: { key: keyof Liens; label: string }[] = [
  { key: "whatsapp", label: "WhatsApp" },
  { key: "facebook", label: "Facebook" },
  { key: "youtube", label: "YouTube" },
  { key: "site", label: "Site web" },
];

function buildInitialLiens(liensProfil?: Liens): LienItem[] {
  const prefilled: LienItem[] = [];
  if (liensProfil) {
    for (const { key, label } of PROFILE_LINK_LABELS) {
      const url = liensProfil[key]?.trim();
      if (url) {
        prefilled.push({ id: `profil-${key}`, label, url });
      }
    }
  }
  // Toujours inclure un champ vide prêt pour ajouter un autre lien
  prefilled.push({ id: "nouveau", label: "", url: "" });
  return prefilled;
}

export function PublicationForm({
  prestataireSlug,
  categorieParDefaut,
  liensProfil,
  initial,
}: {
  prestataireSlug?: string;
  categorieParDefaut: CategoryId;
  liensProfil?: Liens;
  initial?: Brouillon;
}) {
  const [step, setStep] = useState(1);

  const [type, setType] = useState<PublicationType>(initial?.type ?? "article");
  const [categorie, setCategorie] = useState<CategoryId>(initial?.categorie ?? categorieParDefaut);
  const [titre, setTitre] = useState(initial?.titre ?? "");
  const [texte, setTexte] = useState(initial?.texte ?? "");

  // Champs spécifiques Article
  const [chapeau, setChapeau] = useState("");
  const [sourceArticle, setSourceArticle] = useState("");
  const [imageArticle, setImageArticle] = useState<string>("");

  // Champs spécifiques Annonce
  const [typeAnnonce, setTypeAnnonce] = useState("info");
  const [quartierAnnonce, setQuartierAnnonce] = useState("Tous les quartiers");
  const [dateExpiration, setDateExpiration] = useState("");
  const [contactTelephone, setContactTelephone] = useState("");

  // Champs spécifiques Vidéo & Direct
  const [modeVideo, setModeVideo] = useState<"fichier" | "lien">("lien");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoDuree, setVideoDuree] = useState("2:00");
  const [videoFichierNom, setVideoFichierNom] = useState<string>("");
  const [directStatut, setDirectStatut] = useState<"direct" | "programme">("direct");
  const [heureDirect, setHeureDirect] = useState("");

  // Hashtags (#)
  const [hashtags, setHashtags] = useState<string[]>(["Boma"]);
  const [nouveauHashtag, setNouveauHashtag] = useState("");

  // Liens multiples dynamiques (+), pré-remplis depuis le profil (et mis à jour depuis le stockage local)
  const [liens, setLiens] = useState<LienItem[]>(() => buildInitialLiens(liensProfil));

  useEffect(() => {
    if (!prestataireSlug) return;
    const stored = loadProfilLocal(prestataireSlug);
    if (stored?.liens) {
      setLiens(buildInitialLiens(stored.liens));
    }
  }, [prestataireSlug]);

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState<Done | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const [submitError, setSubmitError] = useState<string>();

  function ajouterHashtag(tag: string) {
    const nettoye = tag.replace(/^#/, "").trim();
    if (nettoye && !hashtags.includes(nettoye)) {
      setHashtags((prev) => [...prev, nettoye]);
    }
    setNouveauHashtag("");
  }

  function retirerHashtag(tagASupprimer: string) {
    setHashtags((prev) => prev.filter((t) => t !== tagASupprimer));
  }

  function ajouterLien() {
    setLiens((prev) => [
      ...prev,
      { id: Date.now().toString(), label: "Lien", url: "" },
    ]);
  }

  function modifierLien(id: string, champ: "label" | "url", valeur: string) {
    setLiens((prev) =>
      prev.map((l) => (l.id === id ? { ...l, [champ]: valeur } : l))
    );
  }

  function supprimerLien(id: string) {
    setLiens((prev) => prev.filter((l) => l.id !== id));
  }

  function validateStep(targetStep: number, brouillon = false): Errors {
    const e: Errors = {};
    if (targetStep === 2) {
      if (titre.trim().length < (brouillon ? 3 : 5)) {
        e.titre = brouillon
          ? "Entrez au moins un titre (3 caractères)."
          : "Entrez un titre (5 caractères minimum).";
      }
      if (!brouillon && texte.trim().length < 10) {
        e.texte = "Écrivez votre texte (10 caractères minimum).";
      }
      if (type === "video" && modeVideo === "lien" && videoUrl.trim() && !isValidUrl(videoUrl)) {
        e.video = "Entrez un lien vidéo complet commençant par https://";
      }
    }
    if (targetStep === 3) {
      for (const l of liens) {
        if (l.url.trim() && !isValidUrl(l.url)) {
          e.liens = `Le lien « ${l.label || l.url} » doit commencer par https://`;
          break;
        }
      }
    }
    return e;
  }

  function goNext() {
    const found = validateStep(step, false);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setStep((s) => Math.min(STEPS.length, s + 1));
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  }

  async function submit(brouillon: boolean) {
    const step2Errors = validateStep(2, brouillon);
    const step3Errors = validateStep(3, brouillon);
    const allErrors = { ...step2Errors, ...step3Errors };
    setErrors(allErrors);
    setSubmitError(undefined);

    if (Object.keys(step2Errors).length > 0) {
      setStep(2);
      return;
    }
    if (Object.keys(step3Errors).length > 0) {
      setStep(3);
      return;
    }

    setLoading(brouillon ? "brouillon" : "publie");

    const liensValides = liens
      .filter((l) => l.url.trim() && isValidUrl(l.url))
      .map((l) => ({ label: l.label.trim() || "Consulter le lien", url: l.url.trim() }));

    const premierLien =
      type === "video" && videoUrl.trim()
        ? lienExterneDepuis(videoUrl)
        : liensValides[0];

    try {
      const res = await enregistrerPublication({
        id: initial?.id,
        type,
        titre: titre.trim(),
        texte: texte.trim(),
        categorie,
        lienExterne: premierLien,
        liensExternes: liensValides,
        hashtags,
        chapeau: chapeau.trim() || undefined,
        image: imageArticle || undefined,
        source: sourceArticle.trim() || undefined,
        typeAnnonce,
        dateExpiration: dateExpiration.trim() || undefined,
        contactTelephone: contactTelephone.trim() || undefined,
        quartier: quartierAnnonce,
        videoUrl: videoUrl.trim() || undefined,
        videoDuree: videoDuree.trim() || undefined,
        directStatut: type === "direct" ? directStatut : undefined,
        brouillon,
      });

      if (!res.ok) {
        setSubmitError(res.message);
        return;
      }
      setDone(brouillon ? "brouillon" : "publie");
    } catch {
      setSubmitError("Enregistrement impossible pour le moment. Réessayez.");
    } finally {
      setLoading(null);
    }
  }

  function recommencer() {
    setStep(1);
    setType("article");
    setTitre("");
    setTexte("");
    setChapeau("");
    setSourceArticle("");
    setImageArticle("");
    setVideoUrl("");
    setVideoFichierNom("");
    setDateExpiration("");
    setContactTelephone("");
    setHashtags(["Boma"]);
    const stored = prestataireSlug ? loadProfilLocal(prestataireSlug) : null;
    setLiens(buildInitialLiens(stored?.liens ?? liensProfil));
    setCategorie(categorieParDefaut);
    setErrors({});
    setDone(null);
  }

  if (done) {
    return (
      <div className="mx-auto max-w-sm py-6 text-center">
        <span className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CheckCircle2 className="size-8" strokeWidth={1.75} aria-hidden />
        </span>
        <h2 className="text-xl font-bold text-ink">
          {done === "publie" ? "Publication diffusée avec succès" : "Brouillon enregistré"}
        </h2>
        <p className="mt-2 text-xs text-muted">
          {done === "publie"
            ? "Votre contenu est désormais visible auprès des habitants de Boma."
            : "Vous pourrez reprendre et modifier votre brouillon à tout moment."}
        </p>
        <div className="mt-6 flex flex-col gap-2.5">
          <Link
            href="/espace/publications"
            className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-colors hover:bg-brand-dark"
          >
            Voir mes publications
          </Link>
          <button
            type="button"
            onClick={recommencer}
            className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-sm font-semibold text-ink hover:bg-surface"
          >
            Créer une autre publication
          </button>
        </div>
      </div>
    );
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step < STEPS.length) {
      goNext();
      return;
    }
    void submit(false);
  }

  const currentStep = STEPS[step - 1];
  const formatInfo = FORMATS.find((f) => f.id === type)!;
  const liensValidesPreview = liens.filter((l) => l.url.trim());

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {/* ── En-tête et progression par étapes ── */}
      <div className="space-y-3 border-b border-black/5 pb-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand">
            Étape {step} sur {STEPS.length} · {currentStep.label}
          </span>
          <div className="flex items-center gap-1.5">
            {STEPS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  if (s.id < step) {
                    setErrors({});
                    setStep(s.id);
                  }
                }}
                disabled={s.id > step}
                aria-label={`Étape ${s.id} : ${s.label}`}
                className={`h-2 rounded-full transition-all ${
                  s.id === step
                    ? "w-7 bg-brand"
                    : s.id < step
                      ? "w-2.5 cursor-pointer bg-brand/45 hover:bg-brand/70"
                      : "w-2.5 bg-black/10"
                }`}
              />
            ))}
          </div>
        </div>
        <h2 className="text-lg font-bold tracking-tight text-ink">{currentStep.title}</h2>
      </div>

      {/* ── ÉTAPE 1 : FORMAT & RUBRIQUE ── */}
      {step === 1 && (
        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-ink">
              Choisissez le format de votre publication
            </label>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {FORMATS.map((t) => {
                const isSelected = type === t.id;
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setType(t.id)}
                    className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? "border-brand bg-brand-soft text-brand shadow-xs"
                        : "border-black/10 bg-white text-ink hover:border-black/20 hover:bg-surface"
                    }`}
                  >
                    <div
                      className={`flex size-9 items-center justify-center rounded-xl ${
                        isSelected ? "bg-brand text-white" : "bg-surface text-muted"
                      }`}
                    >
                      <Icon className="size-4.5" />
                    </div>
                    <p className="mt-2.5 text-sm font-bold">{t.label}</p>
                    <p className="text-[11px] text-muted">{t.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <Select
            label="Rubrique / Thématique"
            icon={Tag}
            placeholder="Choisir une rubrique"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value as CategoryId)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </Select>
        </div>
      )}

      {/* ── ÉTAPE 2 : CONTENU SELON LE TYPE ── */}
      {step === 2 && (
        <div className="space-y-4">
          <Field
            label={
              type === "article"
                ? "Titre de l’article"
                : type === "annonce"
                  ? "Titre de l’annonce officielle"
                  : type === "video"
                    ? "Titre de la vidéo"
                    : "Titre du direct"
            }
            icon={Pencil}
            type="text"
            maxLength={120}
            placeholder={
              type === "article"
                ? "Ex. Inauguration des travaux de réhabilitation..."
                : type === "annonce"
                  ? "Ex. Grande braderie du samedi au marché central..."
                  : type === "video"
                    ? "Ex. Découverte de notre nouvel arrivage en vidéo..."
                    : "Ex. Le journal de midi en direct sur Radio Boma..."
            }
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            error={errors.titre}
          />

          {/* SPÉCIFIQUE ARTICLE */}
          {type === "article" && (
            <div className="space-y-4">
              <Field
                label="Chapeau / Résumé introductif (facultatif)"
                icon={Sparkles}
                type="text"
                maxLength={200}
                placeholder="En une ou deux phrases percutantes, résumez l'essentiel..."
                value={chapeau}
                onChange={(e) => setChapeau(e.target.value)}
              />

              <Textarea
                label="Corps de l'article"
                rows={7}
                maxLength={3000}
                placeholder="Rédigez l'intégralité de votre article, reportage ou analyse..."
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                error={errors.texte}
              />

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Field
                    label="Image de couverture (URL ou fichier)"
                    icon={ImageIcon}
                    type="url"
                    placeholder="https://example.org/photo.jpg"
                    value={imageArticle}
                    onChange={(e) => setImageArticle(e.target.value)}
                  />
                </div>
                <div className="flex shrink-0 items-end">
                  <label className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-black/20 bg-white px-4 text-xs font-semibold text-muted transition-colors hover:border-brand hover:text-brand">
                    <Upload className="size-4" />
                    <span>Fichier</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setImageArticle(file.name);
                      }}
                    />
                  </label>
                </div>
              </div>

              <Field
                label="Signature / Auteur de l'article (facultatif)"
                icon={User}
                type="text"
                placeholder="Ex. Rédaction BomaNews, Patrick M., etc."
                value={sourceArticle}
                onChange={(e) => setSourceArticle(e.target.value)}
              />
            </div>
          )}

          {/* SPÉCIFIQUE ANNONCE */}
          {type === "annonce" && (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Type d’annonce
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {TYPES_ANNONCE.map((t) => {
                    const isCur = typeAnnonce === t.id;
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTypeAnnonce(t.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                          isCur
                            ? "border-brand bg-brand text-white shadow-xs"
                            : "border-black/10 bg-white text-ink hover:bg-surface"
                        }`}
                      >
                        <Icon className="size-3.5" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Textarea
                label="Texte du communiqué / annonce"
                rows={5}
                maxLength={2000}
                placeholder="Détaillez votre annonce, les modalités, les prix ou les instructions..."
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                error={errors.texte}
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Select
                  label="Quartier concerné"
                  icon={MapPin}
                  placeholder="Sélectionner un quartier"
                  value={quartierAnnonce}
                  onChange={(e) => setQuartierAnnonce(e.target.value)}
                >
                  <option value="Tous les quartiers">Toute la ville de Boma</option>
                  {QUARTIERS.map((q) => (
                    <option key={q} value={q}>
                      Quartier {q}
                    </option>
                  ))}
                </Select>

                <Field
                  label="Contact direct (téléphone / WhatsApp)"
                  icon={Phone}
                  type="tel"
                  placeholder="+243 ..."
                  value={contactTelephone}
                  onChange={(e) => setContactTelephone(e.target.value)}
                />
              </div>

              <Field
                label="Date d'expiration / Validité (facultatif)"
                icon={Calendar}
                type="text"
                placeholder="Ex. Valable jusqu'au 30 novembre, ou samedi 18h"
                value={dateExpiration}
                onChange={(e) => setDateExpiration(e.target.value)}
              />
            </div>
          )}

          {/* SPÉCIFIQUE VIDÉO */}
          {type === "video" && (
            <div className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label className="text-sm font-medium text-ink">Source de la vidéo</label>
                  <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white p-0.5">
                    <button
                      type="button"
                      onClick={() => setModeVideo("lien")}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                        modeVideo === "lien"
                          ? "bg-brand text-white shadow-xs"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      Lien externe
                    </button>
                    <button
                      type="button"
                      onClick={() => setModeVideo("fichier")}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                        modeVideo === "fichier"
                          ? "bg-brand text-white shadow-xs"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      Fichier vidéo
                    </button>
                  </div>
                </div>

                {modeVideo === "lien" ? (
                  <Field
                    label="Lien de la vidéo (YouTube, Facebook, TikTok)"
                    icon={Video}
                    type="url"
                    placeholder="https://youtube.com/watch?v=... ou https://fb.watch/..."
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    error={errors.video}
                  />
                ) : (
                  <div className="rounded-2xl border-2 border-dashed border-black/15 bg-white p-5 text-center transition-colors hover:border-brand/40">
                    <Film className="mx-auto size-8 text-brand" />
                    <p className="mt-2 text-xs font-semibold text-ink">
                      Sélectionnez votre fichier vidéo (.mp4, .mov)
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      Formats courts recommandés (environ 2 min max)
                    </p>
                    <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-surface px-4 py-1.5 text-xs font-semibold text-ink hover:bg-black/[0.04]">
                      <Upload className="size-3.5" />
                      <span>Choisir une vidéo</span>
                      <input
                        type="file"
                        accept="video/*"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setVideoFichierNom(file.name);
                        }}
                      />
                    </label>
                    {videoFichierNom && (
                      <p className="mt-2 text-xs font-bold text-brand">
                        Fichier sélectionné : {videoFichierNom}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field
                  label="Durée estimée"
                  icon={Clock}
                  type="text"
                  placeholder="Ex. 1:45"
                  value={videoDuree}
                  onChange={(e) => setVideoDuree(e.target.value)}
                />
                <Field
                  label="Lien de votre chaîne (facultatif)"
                  icon={ExternalLink}
                  type="url"
                  placeholder="https://youtube.com/@machaîne"
                  value={videoUrl && modeVideo === "fichier" ? videoUrl : ""}
                  onChange={(e) => setVideoUrl(e.target.value)}
                />
              </div>

              <Textarea
                label="Description de la vidéo"
                rows={4}
                maxLength={1500}
                placeholder="Expliquez ce que présente cette vidéo..."
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                error={errors.texte}
              />
            </div>
          )}

          {/* SPÉCIFIQUE DIRECT */}
          {type === "direct" && (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Statut de la diffusion
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setDirectStatut("direct")}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                      directStatut === "direct"
                        ? "border-live bg-live text-white shadow-xs"
                        : "border-black/10 bg-white text-ink hover:bg-surface"
                    }`}
                  >
                    <span className="size-2 animate-pulse rounded-full bg-white" />
                    <span>En direct maintenant</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDirectStatut("programme")}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                      directStatut === "programme"
                        ? "border-brand bg-brand text-white shadow-xs"
                        : "border-black/10 bg-white text-ink hover:bg-surface"
                    }`}
                  >
                    <Clock className="size-3.5" />
                    <span>Programmé à une heure précise</span>
                  </button>
                </div>
              </div>

              {directStatut === "programme" && (
                <Field
                  label="Date et heure du direct"
                  icon={Calendar}
                  type="text"
                  placeholder="Ex. Aujourd'hui à 12h00, ou Dimanche à 09h30"
                  value={heureDirect}
                  onChange={(e) => setHeureDirect(e.target.value)}
                />
              )}

              <Field
                label="Lien du flux en direct (YouTube, Facebook, Radio)"
                icon={Radio}
                type="url"
                placeholder="https://..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
              />

              <Textarea
                label="Présentation du direct"
                rows={4}
                maxLength={1500}
                placeholder="De quoi parlera ce direct ? Invités, thèmes abordés..."
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                error={errors.texte}
              />
            </div>
          )}
        </div>
      )}

      {/* ── ÉTAPE 3 : HASHTAGS & LIENS EXTERNES ── */}
      {step === 3 && (
        <div className="space-y-6">
          {/* Hashtags */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Hash className="size-4 text-brand" />
              <h3 className="text-sm font-bold text-ink">Hashtags & Mots-clés</h3>
            </div>
            <p className="text-xs text-muted">
              Facultatif : aidez les habitants de Boma à trouver votre publication.
            </p>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-muted">
                  #
                </span>
                <input
                  type="text"
                  value={nouveauHashtag}
                  onChange={(e) => setNouveauHashtag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      ajouterHashtag(nouveauHashtag);
                    }
                  }}
                  placeholder="Ex. Kalamu, Promo, Santé..."
                  className="h-10 w-full rounded-xl border border-black/10 bg-white pl-8 pr-3 text-xs placeholder:text-muted/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <button
                type="button"
                onClick={() => ajouterHashtag(nouveauHashtag)}
                className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl border border-black/10 bg-surface px-4 text-xs font-semibold text-ink hover:bg-black/[0.04]"
              >
                <Plus className="size-3.5" />
                <span>Ajouter</span>
              </button>
            </div>

            {hashtags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {hashtags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand"
                  >
                    <span>#{tag}</span>
                    <button
                      type="button"
                      onClick={() => retirerHashtag(tag)}
                      title={`Retirer #${tag}`}
                      className="rounded-full p-0.5 transition-colors hover:bg-brand/20"
                    >
                      <X className="size-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div>
              <p className="mb-1.5 text-[11px] font-semibold text-muted">
                Suggestions populaires à Boma :
              </p>
              <div className="flex flex-wrap gap-1.5">
                {HASHTAGS_POPULAIRES.map((tag) => {
                  const dejaAjoute = hashtags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        if (dejaAjoute) retirerHashtag(tag);
                        else ajouterHashtag(tag);
                      }}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                        dejaAjoute
                          ? "border-brand bg-brand text-white"
                          : "border-black/10 bg-surface text-ink hover:border-black/20"
                      }`}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Liens externes */}
          <div className="space-y-3 border-t border-black/5 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Link2 className="size-4 text-brand" />
                <h3 className="text-sm font-bold text-ink">Liens externes & contacts</h3>
              </div>
              <button
                type="button"
                onClick={ajouterLien}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1 text-xs font-semibold text-ink shadow-xs transition-colors hover:bg-surface"
              >
                <Plus className="size-3.5 text-brand" strokeWidth={2.5} />
                <span>Ajouter un lien</span>
              </button>
            </div>

            <p className="text-xs text-muted">
              Facultatif : WhatsApp, page Facebook, site web, etc.
            </p>

            <div className="space-y-2.5">
              {liens.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-2 rounded-xl border border-black/[0.08] bg-surface/30 p-2.5 sm:flex-row sm:items-center"
                >
                  <input
                    type="text"
                    placeholder="Intitulé (ex. WhatsApp)"
                    value={item.label}
                    onChange={(e) => modifierLien(item.id, "label", e.target.value)}
                    className="h-9 rounded-lg border border-black/10 bg-white px-3 text-xs placeholder:text-muted/70 focus:border-brand focus:outline-none sm:w-1/3"
                  />
                  <div className="flex flex-1 items-center gap-2">
                    <input
                      type="url"
                      placeholder="https://..."
                      value={item.url}
                      onChange={(e) => modifierLien(item.id, "url", e.target.value)}
                      className="h-9 flex-1 rounded-lg border border-black/10 bg-white px-3 text-xs placeholder:text-muted/70 focus:border-brand focus:outline-none"
                    />
                    {liens.length > 1 && (
                      <button
                        type="button"
                        onClick={() => supprimerLien(item.id)}
                        title="Supprimer ce lien"
                        aria-label="Supprimer ce lien"
                        className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-red-50 hover:text-live"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {errors.liens && <FieldError>{errors.liens}</FieldError>}
          </div>
        </div>
      )}

      {/* ── ÉTAPE 4 : RÉCAPITULATIF & DIFFUSION ── */}
      {step === 4 && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-black/[0.08] bg-surface/40 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                  <formatInfo.icon className="size-3.5" aria-hidden />
                  {formatInfo.label}
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-muted border border-black/5">
                  {categoryLabel(categorie)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-semibold text-brand hover:underline"
              >
                Modifier
              </button>
            </div>

            <div className="border-t border-black/5 pt-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-ink">{titre.trim()}</h3>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="shrink-0 text-xs font-semibold text-brand hover:underline"
                >
                  Modifier
                </button>
              </div>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-muted line-clamp-5">
                {texte.trim()}
              </p>
            </div>

            {(hashtags.length > 0 || liensValidesPreview.length > 0) && (
              <div className="border-t border-black/5 pt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted">Visibilité & liens</span>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-semibold text-brand hover:underline"
                  >
                    Modifier
                  </button>
                </div>
                {hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {hashtags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-brand border border-brand/20"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
                {liensValidesPreview.length > 0 && (
                  <ul className="space-y-1 text-xs text-ink">
                    {liensValidesPreview.map((l) => (
                      <li key={l.id} className="truncate">
                        • <strong>{l.label || "Lien"}</strong> : {l.url}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {submitError && <FieldError>{submitError}</FieldError>}
        </div>
      )}

      {/* ── BARRE DE NAVIGATION DES ÉTAPES ── */}
      <div className="flex flex-col-reverse gap-2.5 border-t border-black/5 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          {step > 1 && (
            <button
              type="button"
              onClick={goBack}
              disabled={loading !== null}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-surface disabled:opacity-50"
            >
              <ArrowLeft className="size-4" aria-hidden />
              <span>Retour</span>
            </button>
          )}
          {step >= 2 && (
            <button
              type="button"
              onClick={() => void submit(true)}
              disabled={loading !== null}
              className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white px-5 text-sm font-semibold text-muted transition-colors hover:bg-surface hover:text-ink disabled:opacity-50"
            >
              {loading === "brouillon" ? "Enregistrement…" : "Brouillon"}
            </button>
          )}
        </div>

        {step < STEPS.length ? (
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-all hover:bg-brand-dark active:scale-95"
          >
            <span>Continuer</span>
            <ArrowRight className="size-4" aria-hidden />
          </button>
        ) : (
          <button
            type="submit"
            disabled={loading !== null}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-all hover:bg-brand-dark active:scale-95 disabled:opacity-50"
          >
            <Plus className="size-4" strokeWidth={2.5} />
            <span>{loading === "publie" ? "Envoi en cours…" : "Publier à Boma"}</span>
          </button>
        )}
      </div>
    </form>
  );
}
