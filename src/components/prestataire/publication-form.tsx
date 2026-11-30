"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Calendar,
  Camera,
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
  Play,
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
import { buttonStyles } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES, QUARTIERS, type CategoryId } from "@/lib/constants";
import type { Brouillon, PublicationType } from "@/lib/mock-data";
import {
  enregistrerPublication,
  isValidUrl,
  lienExterneDepuis,
} from "@/lib/prestataire";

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

export function PublicationForm({
  categorieParDefaut,
  initial,
}: {
  categorieParDefaut: CategoryId;
  initial?: Brouillon;
}) {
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

  // Liens multiples dynamiques (+)
  const [liens, setLiens] = useState<LienItem[]>([
    { id: "1", label: "Lien WhatsApp", url: "" },
  ]);

  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState<Done | null>(null);
  const [done, setDone] = useState<Done | null>(null);
  const [submitError, setSubmitError] = useState<string>();

  // Gestion des hashtags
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

  // Gestion des liens dynamiques (+)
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

  function validate(brouillon: boolean): Errors {
    const e: Errors = {};
    if (titre.trim().length < (brouillon ? 3 : 5)) {
      e.titre = brouillon
        ? "Entrez au moins un titre (3 caractères)."
        : "Entrez un titre (5 caractères minimum).";
    }
    if (!brouillon && texte.trim().length < 10) {
      e.texte = "Écrivez votre texte (10 caractères minimum).";
    }

    if (type === "video" && modeVideo === "lien" && videoUrl.trim()) {
      if (!isValidUrl(videoUrl)) {
        e.video = "Entrez un lien vidéo complet commençant par https://";
      }
    }

    // Vérifier les URLs valides parmi les liens saisis
    for (const l of liens) {
      if (l.url.trim() && !isValidUrl(l.url)) {
        e.liens = `Le lien « ${l.label || l.url} » doit commencer par https://`;
        break;
      }
    }

    return e;
  }

  async function submit(brouillon: boolean) {
    const found = validate(brouillon);
    setErrors(found);
    setSubmitError(undefined);
    if (Object.keys(found).length > 0) return;

    setLoading(brouillon ? "brouillon" : "publie");

    // Nettoyer les liens valides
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
    setLiens([{ id: "1", label: "Lien WhatsApp", url: "" }]);
    setCategorie(categorieParDefaut);
    setErrors({});
    setDone(null);
  }

  if (done) {
    return (
      <div className="mx-auto max-w-sm pt-6 text-center">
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
    void submit(false);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {/* ── 1. Sélecteur de type respectif (Article, Annonce, Vidéo, Direct) ── */}
      <div>
        <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">
          1. Format de la publication
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            {
              id: "article" as PublicationType,
              label: "Article",
              desc: "Texte & photos",
              icon: Newspaper,
            },
            {
              id: "annonce" as PublicationType,
              label: "Annonce",
              desc: "Avis & offres",
              icon: Megaphone,
            },
            {
              id: "video" as PublicationType,
              label: "Vidéo",
              desc: "Format vidéo court",
              icon: Video,
            },
            {
              id: "direct" as PublicationType,
              label: "Direct",
              desc: "Live & streaming",
              icon: Radio,
            },
          ].map((t) => {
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
                    : "border-black/10 bg-white text-ink hover:bg-surface hover:border-black/20"
                }`}
              >
                <div
                  className={`flex size-9 items-center justify-center rounded-xl ${
                    isSelected ? "bg-brand text-white" : "bg-surface text-muted"
                  }`}
                >
                  <Icon className="size-4.5" />
                </div>
                <p className="mt-2 text-sm font-bold">{t.label}</p>
                <p className="text-[11px] text-muted">{t.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 2. Rubrique BomaNews ── */}
      <div>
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

      {/* ── 3. Champs respectifs selon le type de contenu ── */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-4 sm:p-5 space-y-4 shadow-xs">
        {/* Titre général */}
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

        {/* ── SPÉCIFIQUE ARTICLE ── */}
        {type === "article" && (
          <div className="space-y-4 pt-1">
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
              rows={8}
              maxLength={3000}
              placeholder="Rédigez l'intégralité de votre article, reportage ou analyse..."
              value={texte}
              onChange={(e) => setTexte(e.target.value)}
              error={errors.texte}
            />

            {/* Illustration de l'article */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">
                Image d’illustration ou couverture de l’article
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <div className="relative flex-1">
                  <Field
                    label="URL de l'image"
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
                    <span>Choisir un fichier</span>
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

        {/* ── SPÉCIFIQUE ANNONCE ── */}
        {type === "annonce" && (
          <div className="space-y-4 pt-1">
            {/* Type d'annonce */}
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
              rows={6}
              maxLength={2000}
              placeholder="Détaillez votre annonce, les modalités, les prix ou les instructions pour les habitants..."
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
                label="Contact direct (téléphone ou WhatsApp)"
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

        {/* ── SPÉCIFIQUE VIDÉO ── */}
        {type === "video" && (
          <div className="space-y-4 pt-1">
            {/* Choix du mode d'import vidéo */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-medium text-ink">
                  Source de la vidéo
                </label>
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
                    Téléverser un fichier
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
                <div className="rounded-2xl border-2 border-dashed border-black/15 bg-white p-6 text-center transition-colors hover:border-brand/40">
                  <Film className="mx-auto size-9 text-brand" />
                  <p className="mt-2 text-xs font-semibold text-ink">
                    Glissez votre fichier vidéo ici (.mp4, .mov)
                  </p>
                  <p className="mt-1 text-[11px] text-muted">
                    Formats courts recommandés (environ 2 min max)
                  </p>
                  <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-surface border border-black/10 px-4 py-1.5 text-xs font-semibold text-ink hover:bg-black/[0.04]">
                    <Upload className="size-3.5" />
                    <span>Sélectionner la vidéo</span>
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
                    <p className="mt-2.5 text-xs font-bold text-brand">
                      Fichier sélectionné : {videoFichierNom}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field
                label="Durée estimée de la vidéo"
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
              rows={5}
              maxLength={1500}
              placeholder="Expliquez ce que présente cette vidéo..."
              value={texte}
              onChange={(e) => setTexte(e.target.value)}
              error={errors.texte}
            />
          </div>
        )}

        {/* ── SPÉCIFIQUE DIRECT (LIVE) ── */}
        {type === "direct" && (
          <div className="space-y-4 pt-1">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">
                Statut de la diffusion
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDirectStatut("direct")}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                    directStatut === "direct"
                      ? "border-live bg-live text-white shadow-xs"
                      : "border-black/10 bg-white text-ink hover:bg-surface"
                  }`}
                >
                  <span className="size-2 rounded-full bg-white animate-pulse" />
                  <span>En direct maintenant</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDirectStatut("programme")}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold transition-all ${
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
              label="Lien du flux en direct (YouTube Live, Facebook Live, Radio stream)"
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

      {/* ── 4. SECTION HASHTAGS (#) ── */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Hash className="size-4 text-brand" />
          <h3 className="text-sm font-bold text-ink">
            Hashtags & Mots-clés de découverte
          </h3>
        </div>
        <p className="text-xs text-muted">
          Ajoutez des hashtags pour que les habitants de Boma trouvent facilement votre contenu.
        </p>

        {/* Champ d'ajout manuel de hashtag */}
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
            className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl bg-surface border border-black/10 px-4 text-xs font-semibold text-ink hover:bg-black/[0.04]"
          >
            <Plus className="size-3.5" />
            <span>Ajouter</span>
          </button>
        </div>

        {/* Liste des hashtags choisis */}
        {hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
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
                  className="rounded-full p-0.5 hover:bg-brand/20 transition-colors"
                >
                  <X className="size-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Suggestions populaires en un clic */}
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

      {/* ── 5. SECTION LIENS MULTIPLES AVEC BOUTON (+) ── */}
      <div className="rounded-2xl border border-black/[0.08] bg-white p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link2 className="size-4 text-brand" />
            <h3 className="text-sm font-bold text-ink">
              Liens externes & canaux de contact
            </h3>
          </div>

          {/* Bouton avec l'icône + pour ajouter d'autres liens */}
          <button
            type="button"
            onClick={ajouterLien}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1 text-xs font-semibold text-ink shadow-xs transition-colors hover:bg-surface"
          >
            <Plus className="size-3.5 text-brand" strokeWidth={2.5} />
            <span>Ajouter un autre lien</span>
          </button>
        </div>

        <p className="text-xs text-muted">
          Ajoutez vos boutons d'action : commande WhatsApp, page Facebook, site web officiel, etc.
        </p>

        {/* Liste dynamique des liens */}
        <div className="space-y-2.5 pt-1">
          {liens.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center gap-2 rounded-xl border border-black/[0.08] bg-surface/30 p-2.5"
            >
              {/* Intitulé du lien */}
              <input
                type="text"
                placeholder="Intitulé (ex. Commander sur WhatsApp)"
                value={item.label}
                onChange={(e) => modifierLien(item.id, "label", e.target.value)}
                className="h-9 w-1/3 min-w-[120px] rounded-lg border border-black/10 bg-white px-3 text-xs placeholder:text-muted/70 focus:border-brand focus:outline-none"
              />

              {/* URL du lien */}
              <input
                type="url"
                placeholder="https://..."
                value={item.url}
                onChange={(e) => modifierLien(item.id, "url", e.target.value)}
                className="h-9 flex-1 rounded-lg border border-black/10 bg-white px-3 text-xs placeholder:text-muted/70 focus:border-brand focus:outline-none"
              />

              {/* Bouton poubelle pour supprimer la ligne */}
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
          ))}
        </div>

        {errors.liens && <FieldError>{errors.liens}</FieldError>}
      </div>

      {submitError && <FieldError>{submitError}</FieldError>}

      {/* ── 6. BOUTONS DE PUBLICATION ── */}
      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button
          type="submit"
          disabled={loading !== null}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-all hover:bg-brand-dark hover:shadow-[0_6px_20px_rgba(0,113,227,0.42)] active:scale-95 disabled:opacity-50"
        >
          <Plus className="size-4" strokeWidth={2.5} />
          <span>{loading === "publie" ? "Envoi en cours…" : "Publier à Boma"}</span>
        </button>

        <button
          type="button"
          onClick={() => void submit(true)}
          disabled={loading !== null}
          className="flex h-12 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface active:scale-95 disabled:opacity-50"
        >
          {loading === "brouillon" ? "Enregistrement…" : "Enregistrer comme brouillon"}
        </button>
      </div>
    </form>
  );
}
