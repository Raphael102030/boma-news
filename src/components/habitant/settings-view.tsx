"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Check,
  ChevronRight,
  FileText,
  History,
  Lock,
  LogOut,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  User,
} from "lucide-react";
import { DocumentDialog } from "@/components/auth/signup/document-dialog";
import { buttonStyles } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { PasswordToggle } from "@/components/ui/password-toggle";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  CATEGORIES,
  MIN_INTERESTS,
  MIN_PASSWORD_LENGTH,
  QUARTIERS,
  type CategoryId,
} from "@/lib/constants";
import { LEGAL_DOCUMENTS, type LegalDocument } from "@/lib/legal";
import { CURRENT_USER } from "@/lib/mock-data";

const card = "overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-xs";

function SectionTitle({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof User;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex items-start gap-3 border-b border-black/5 px-5 py-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <Icon className="size-[18px]" aria-hidden />
      </span>
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
        {description && <p className="mt-0.5 text-[13px] text-muted">{description}</p>}
      </div>
    </div>
  );
}

function SavedBadge({ show, text = "Enregistré" }: { show: boolean; text?: string }) {
  if (!show) return null;
  return (
    <span
      role="status"
      className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand"
    >
      <Check className="size-3.5" aria-hidden />
      {text}
    </span>
  );
}

export function SettingsView() {
  // 1. Profil & Quartier
  const [nom, setNom] = useState(CURRENT_USER.nom);
  const [quartier, setQuartier] = useState<string>(CURRENT_USER.quartier);
  const [profilError, setProfilError] = useState<string>();
  const [profilSaved, setProfilSaved] = useState(false);

  // 2. Centres d’intérêt
  const [interests, setInterests] = useState<CategoryId[]>(["actualites", "annonces", "radio"]);
  const [interestsSaved, setInterestsSaved] = useState(false);

  // 3. Préférences lecture & données
  const [autoPlay, setAutoPlay] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);

  // 4. Mot de passe
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [pwdError, setPwdError] = useState<string>();
  const [pwdSaved, setPwdSaved] = useState(false);

  // 5. Documents légaux & historique
  const [openDoc, setOpenDoc] = useState<LegalDocument | null>(null);
  const [historyCleared, setHistoryCleared] = useState(false);

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = nom.trim();
    if (trimmed.length < 2) {
      setProfilError("Indiquez un nom d’au moins 2 caractères.");
      return;
    }
    setProfilError(undefined);
    setProfilSaved(true);
    setTimeout(() => setProfilSaved(false), 2500);
  }

  function toggleInterest(id: CategoryId) {
    setInterestsSaved(false);
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function saveInterests() {
    if (interests.length < MIN_INTERESTS) return;
    setInterestsSaved(true);
    setTimeout(() => setInterestsSaved(false), 2500);
  }

  function handlePasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!currentPwd) {
      setPwdError("Entrez votre mot de passe actuel.");
      return;
    }
    if (newPwd.length < MIN_PASSWORD_LENGTH) {
      setPwdError(`Le nouveau mot de passe doit contenir au moins ${MIN_PASSWORD_LENGTH} caractères.`);
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdError("Les deux mots de passe ne correspondent pas.");
      return;
    }
    setPwdError(undefined);
    setCurrentPwd("");
    setNewPwd("");
    setConfirmPwd("");
    setPasswordOpen(false);
    setPwdSaved(true);
    setTimeout(() => setPwdSaved(false), 3000);
  }

  function clearRecentSearches() {
    try {
      localStorage.removeItem("bomanews:recent-searches");
    } catch {
      /* ignoré */
    }
    setHistoryCleared(true);
    setTimeout(() => setHistoryCleared(false), 2500);
  }

  return (
    <div className="space-y-5">
      {/* 1. Profil & Localisation */}
      <section className={card}>
        <SectionTitle
          icon={User}
          title="Profil et quartier"
          description="Ces informations personnalisent votre fil d’actualités à Boma."
        />
        <form onSubmit={saveProfile} className="space-y-4 p-5">
          <Field
            label="Nom affiché"
            icon={User}
            value={nom}
            onChange={(e) => {
              setNom(e.target.value);
              setProfilError(undefined);
            }}
            placeholder="Votre nom"
            error={profilError}
          />
          <Select
            label="Quartier à Boma"
            icon={MapPin}
            placeholder="Choisissez votre quartier"
            value={quartier}
            onChange={(e) => setQuartier(e.target.value)}
          >
            {QUARTIERS.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </Select>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <SavedBadge show={profilSaved} text="Profil mis à jour" />
            <button
              type="submit"
              className="ml-auto inline-flex h-10 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-dark"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </section>

      {/* 2. Centres d'intérêt */}
      <section className={card}>
        <SectionTitle
          icon={Sparkles}
          title="Centres d’intérêt"
          description={`Sélectionnez au moins ${MIN_INTERESTS} rubriques pour affiner « Pour vous ».`}
        />
        <div className="p-5">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = interests.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleInterest(cat.id)}
                  aria-pressed={active}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-brand bg-brand-soft text-brand"
                      : "border-black/10 bg-white text-ink hover:bg-surface"
                  }`}
                >
                  {active && <Check className="size-3.5" aria-hidden />}
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-black/5 pt-4">
            <p className="text-xs text-muted">
              {interests.length < MIN_INTERESTS
                ? `Choisissez encore ${MIN_INTERESTS - interests.length} rubrique(s).`
                : `${interests.length} rubriques sélectionnées`}
            </p>
            <div className="flex items-center gap-3">
              <SavedBadge show={interestsSaved} />
              <button
                type="button"
                disabled={interests.length < MIN_INTERESTS}
                onClick={saveInterests}
                className="inline-flex h-10 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-45"
              >
                Appliquer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Préférences de l'application */}
      <section className={card}>
        <SectionTitle
          icon={SlidersHorizontal}
          title="Préférences de l’application"
          description="Contrôlez la lecture des vidéos, la consommation de données et vos alertes."
        />
        <ul className="divide-y divide-black/5">
          <li>
            <Switch
              checked={autoPlay}
              onChange={setAutoPlay}
              label="Lecture automatique des vidéos"
              description="Démarre les aperçus vidéo en mode muet dans le fil."
            />
          </li>
          <li>
            <Switch
              checked={dataSaver}
              onChange={setDataSaver}
              label="Mode économie de données"
              description="Réduit la qualité vidéo sur connexion mobile."
            />
          </li>
          <li>
            <Link
              href="/notifications/preferences"
              className="flex h-14 items-center gap-3 px-4 transition-colors hover:bg-surface/60"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Bell className="size-4" aria-hidden />
              </span>
              <span className="flex-1 text-[15px] font-medium text-ink">
                Préférences de notifications
              </span>
              <ChevronRight className="size-4 text-muted" aria-hidden />
            </Link>
          </li>
        </ul>
      </section>

      {/* 4. Sécurité & Confidentialité */}
      <section className={card}>
        <SectionTitle
          icon={ShieldCheck}
          title="Sécurité et confidentialité"
          description="Protégez votre compte et consultez les documents légaux."
        />
        <div className="divide-y divide-black/5">
          <div className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-8 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Lock className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="text-[15px] font-medium text-ink">Mot de passe</p>
                  <p className="text-[13px] text-muted">
                    Modifiez votre mot de passe à tout moment.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <SavedBadge show={pwdSaved} text="Mot de passe modifié" />
                <button
                  type="button"
                  onClick={() => {
                    setPasswordOpen((v) => !v);
                    setPwdError(undefined);
                  }}
                  className="rounded-full border border-black/10 px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-surface"
                >
                  {passwordOpen ? "Annuler" : "Modifier"}
                </button>
              </div>
            </div>

            {passwordOpen && (
              <form onSubmit={handlePasswordSubmit} className="mt-4 space-y-3 border-t border-black/5 pt-4">
                <Field
                  label="Mot de passe actuel"
                  icon={Lock}
                  type={showPwd ? "text" : "password"}
                  value={currentPwd}
                  onChange={(e) => setCurrentPwd(e.target.value)}
                  trailing={<PasswordToggle shown={showPwd} onToggle={() => setShowPwd((v) => !v)} />}
                />
                <Field
                  label="Nouveau mot de passe"
                  icon={Lock}
                  type={showPwd ? "text" : "password"}
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  hint={`Minimum ${MIN_PASSWORD_LENGTH} caractères.`}
                />
                <Field
                  label="Confirmer le nouveau mot de passe"
                  icon={Lock}
                  type={showPwd ? "text" : "password"}
                  value={confirmPwd}
                  onChange={(e) => setConfirmPwd(e.target.value)}
                  error={pwdError}
                />
                <button type="submit" className={buttonStyles("primary")}>
                  Mettre à jour le mot de passe
                </button>
              </form>
            )}
          </div>

          {LEGAL_DOCUMENTS.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setOpenDoc(doc)}
              className="flex h-14 w-full items-center gap-3 px-4 text-left transition-colors hover:bg-surface/60"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-surface text-muted">
                <FileText className="size-4" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-medium text-ink">{doc.title}</span>
              </span>
              <ChevronRight className="size-4 text-muted" aria-hidden />
            </button>
          ))}
        </div>
      </section>

      {/* 5. Données locales & Session */}
      <section className={card}>
        <ul className="divide-y divide-black/5">
          <li>
            <button
              type="button"
              onClick={clearRecentSearches}
              className="flex h-14 w-full items-center gap-3 px-4 text-left transition-colors hover:bg-surface/60"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-surface text-muted">
                <History className="size-4" aria-hidden />
              </span>
              <span className="flex-1 text-[15px] font-medium text-ink">
                Effacer l’historique de recherche
              </span>
              <SavedBadge show={historyCleared} text="Effacé" />
            </button>
          </li>
          <li>
            <Link
              href="/connexion"
              className="flex h-14 items-center gap-3 px-4 text-live transition-colors hover:bg-live/5"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-live/10 text-live">
                <LogOut className="size-4" aria-hidden />
              </span>
              <span className="flex-1 text-[15px] font-semibold">Se déconnecter</span>
              <ChevronRight className="size-4 opacity-60" aria-hidden />
            </Link>
          </li>
        </ul>
      </section>

      <DocumentDialog doc={openDoc} onClose={() => setOpenDoc(null)} />
    </div>
  );
}
