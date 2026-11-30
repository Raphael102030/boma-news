"use client";

import { useState } from "react";
import {
  CheckCircle2,
  CheckCheck,
  Clock,
  HelpCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Video,
  Zap,
  CalendarDays,
  ArrowRight,
  Info,
} from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import {
  ABONNEMENT_CURRENT,
  FORMULES_ABONNEMENT,
  type DureeAbonnement,
  type OperateurMobile,
} from "@/lib/mock-data";
import { souscrireAbonnement } from "@/lib/prestataire";

const OPERATEURS: {
  id: OperateurMobile;
  nom: string;
  code: string;
  logo: string;
  couleur: string;
  bg: string;
  ring: string;
}[] = [
  {
    id: "M-Pesa",
    nom: "Vodacom M-Pesa",
    code: "*1122#",
    logo: "/images/operateurs/m-pesa.svg",
    couleur: "text-red-600",
    bg: "bg-red-50/70 border-red-200",
    ring: "ring-red-400/40",
  },
  {
    id: "Orange Money",
    nom: "Orange Money",
    code: "#144#",
    logo: "/images/operateurs/orange-money.svg",
    couleur: "text-orange-600",
    bg: "bg-orange-50/70 border-orange-200",
    ring: "ring-orange-400/40",
  },
  {
    id: "Airtel Money",
    nom: "Airtel Money",
    code: "*501#",
    logo: "/images/operateurs/airtel.svg",
    couleur: "text-rose-600",
    bg: "bg-rose-50/70 border-rose-200",
    ring: "ring-rose-400/40",
  },
];

const AVANTAGES = [
  "Fiche prestataire visible par toute la ville de Boma",
  "Publications illimitées (articles, annonces, vidéos, événements)",
  "Liens directs vers vos réseaux sociaux et site web",
  "Badge prestataire actif dans le fil d'actualité",
];

export function AbonnementView() {
  const [selectedFormule, setSelectedFormule] =
    useState<DureeAbonnement>("2_semaines");
  const [selectedOperateur, setSelectedOperateur] =
    useState<OperateurMobile>("M-Pesa");
  const [telephone, setTelephone] = useState("0812345678");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string>();

  const activeFormule = FORMULES_ABONNEMENT.find(
    (f) => f.id === selectedFormule,
  );
  const currentFormuleLabel = FORMULES_ABONNEMENT.find(
    (f) => f.id === ABONNEMENT_CURRENT.formule,
  )?.label;

  const currentOperateurInfo = OPERATEURS.find(
    (op) => op.id === ABONNEMENT_CURRENT.operateur,
  );
  const selectedOperateurInfo = OPERATEURS.find(
    (op) => op.id === selectedOperateur,
  );

  async function handlePaiement(e: React.FormEvent) {
    e.preventDefault();
    if (!telephone.trim()) {
      setError("Veuillez entrer votre numéro de téléphone Mobile Money.");
      return;
    }
    setError(undefined);
    setLoading(true);
    try {
      const res = await souscrireAbonnement({
        formule: selectedFormule,
        operateur: selectedOperateur,
        telephone,
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        setError(res.message);
      }
    } catch {
      setError("Une erreur est survenue lors de l'initiation du paiement.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* ── Statut abonnement actuel ── */}
      <div className="rounded-2xl border border-black/[0.07] bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
              <ShieldCheck className="size-5" aria-hidden />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Actif
                </span>
                <div className="flex items-center gap-1.5 text-xs text-muted">
                  <span>Formule {currentFormuleLabel} · via</span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-surface px-1.5 py-0.5 font-medium text-ink border border-black/[0.06]">
                    {currentOperateurInfo && (
                      <img
                        src={currentOperateurInfo.logo}
                        alt=""
                        className="h-3.5 w-auto max-w-[40px] object-contain"
                      />
                    )}
                    <span>{ABONNEMENT_CURRENT.operateur}</span>
                  </span>
                </div>
              </div>
              <p className="mt-1 text-sm font-semibold text-ink">
                Votre abonnement est en cours
              </p>
              <p className="text-xs text-muted">
                Expire le {ABONNEMENT_CURRENT.expireLe} —{" "}
                {ABONNEMENT_CURRENT.joursRestants} jours restants
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-black/[0.07] bg-surface px-4 py-2.5 text-xs text-ink">
            <CalendarDays className="size-4 text-brand shrink-0" />
            <span>
              Renouveler avant le{" "}
              <strong>{ABONNEMENT_CURRENT.expireLe}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* ── Layout 2 colonnes desktop ── */}
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Colonne gauche : formules + paiement */}
        <div className="space-y-6">
          {/* Choix de la formule */}
          <div className="rounded-2xl border border-black/[0.07] bg-white p-5 shadow-xs">
            <div className="mb-4">
              <h2 className="text-base font-semibold text-ink">
                Choisissez votre durée
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Des durées souples adaptées à vos besoins — séminaire, concert,
                promotion ou présence permanente.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {FORMULES_ABONNEMENT.map((formule) => {
                const isSelected = selectedFormule === formule.id;
                return (
                  <button
                    key={formule.id}
                    type="button"
                    onClick={() => {
                      setSelectedFormule(formule.id);
                      setSuccess(false);
                    }}
                    className={`relative flex flex-col rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 ${
                      isSelected
                        ? "border-brand bg-brand/5 ring-1 ring-brand/30"
                        : "border-black/[0.08] bg-white hover:border-black/20 hover:bg-surface/60"
                    }`}
                  >
                    {formule.populaire && (
                      <span className="absolute -top-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold text-white shadow-xs">
                        <Sparkles className="size-2.5" />
                        Recommandé
                      </span>
                    )}

                    {/* Durée + économie */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-semibold ${isSelected ? "text-brand" : "text-ink"}`}
                      >
                        {formule.label}
                      </span>
                      {formule.economie && (
                        <span className="rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                          {formule.economie}
                        </span>
                      )}
                    </div>

                    {/* Prix */}
                    <div className="mt-2.5">
                      <span
                        className={`text-lg font-bold leading-none ${isSelected ? "text-brand" : "text-ink"}`}
                      >
                        {formule.prixCDF.toLocaleString()}
                      </span>
                      <span className="ml-1 text-xs text-muted">CDF</span>
                      <span className="block mt-0.5 text-[11px] text-muted">
                        ≈ {formule.prixUSD} $ USD
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-2 text-[11px] leading-relaxed text-muted line-clamp-2">
                      {formule.description}
                    </p>

                    {/* Radio indicator */}
                    <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-black/[0.06]">
                      <span className="text-[11px] text-muted">
                        {formule.dureeJours} jour
                        {formule.dureeJours > 1 ? "s" : ""}
                      </span>
                      <span
                        className={`flex size-4 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-brand bg-brand"
                            : "border-black/20 bg-white"
                        }`}
                      >
                        {isSelected && (
                          <span className="size-1.5 rounded-full bg-white" />
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Formulaire de paiement */}
          <div className="rounded-2xl border border-black/[0.07] bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="size-4 text-brand" aria-hidden />
              <h2 className="text-base font-semibold text-ink">
                Paiement Mobile Money
              </h2>
            </div>

            {success ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white p-2 border border-emerald-200 shadow-xs">
                  {selectedOperateurInfo ? (
                    <img
                      src={selectedOperateurInfo.logo}
                      alt={selectedOperateur}
                      className="size-full object-contain"
                    />
                  ) : (
                    <CheckCircle2 className="size-8 text-emerald-600" />
                  )}
                </div>
                <h3 className="mt-3 text-base font-semibold text-emerald-900">
                  Demande de paiement envoyée !
                </h3>
                <p className="mt-1.5 text-xs text-emerald-800 max-w-sm mx-auto leading-relaxed">
                  Confirmez la transaction sur votre téléphone via{" "}
                  <strong>{selectedOperateur}</strong>. Votre espace sera
                  automatiquement renouvelé dès validation.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className={`${buttonStyles("secondary")} mt-4 h-9 text-xs`}
                >
                  Faire une autre opération
                </button>
              </div>
            ) : (
              <form onSubmit={handlePaiement} className="space-y-5">
                {/* Choix opérateur : uniquement les logos */}
                <div>
                  <p className="mb-2.5 text-xs font-semibold text-muted uppercase tracking-wider">
                    Opérateur Mobile Money
                  </p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {OPERATEURS.map((op) => {
                      const isChecked = selectedOperateur === op.id;
                      return (
                        <button
                          key={op.id}
                          type="button"
                          onClick={() => setSelectedOperateur(op.id)}
                          aria-label={op.nom}
                          className={`group relative flex h-20 items-center justify-center rounded-2xl border p-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 ${
                            isChecked
                              ? `${op.bg} ring-2 ${op.ring} shadow-xs`
                              : "border-black/[0.08] bg-white hover:border-black/20 hover:bg-surface/50"
                          }`}
                        >
                          {/* Photo / Logo officiel uniquement */}
                          <img
                            src={op.logo}
                            alt={op.nom}
                            className="h-full w-auto max-h-12 max-w-[120px] object-contain transition-transform group-hover:scale-105"
                          />

                          {/* Indicateur de sélection radio en coin */}
                          <span
                            className={`absolute top-2 right-2 flex size-4 items-center justify-center rounded-full border transition-colors ${
                              isChecked
                                ? "border-brand bg-brand text-white"
                                : "border-black/20 bg-white/80"
                            }`}
                          >
                            {isChecked && (
                              <span className="size-1.5 rounded-full bg-white" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Numéro */}
                <div>
                  <Field
                    id="num-telephone"
                    label="Numéro Mobile Money"
                    icon={Phone}
                    type="tel"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    placeholder="08X XXX XXXX"
                    hint="Sans indicatif ou avec +243 (ex : 0812345678)"
                  />
                </div>

                {/* Erreur */}
                {error && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3">
                    <Info className="size-4 text-red-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-red-700">{error}</p>
                  </div>
                )}

                {/* Récapitulatif + bouton */}
                <div className="rounded-xl border border-black/[0.07] bg-surface p-4">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <p className="text-xs text-muted">Total à payer</p>
                      <p className="mt-0.5 text-xl font-bold text-ink leading-none">
                        {activeFormule?.prixCDF.toLocaleString()}{" "}
                        <span className="text-sm font-semibold">CDF</span>
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        ≈ {activeFormule?.prixUSD} $ · {activeFormule?.label}
                      </p>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className={`${buttonStyles("primary")} h-11 px-6 text-sm flex items-center gap-2.5 disabled:opacity-60 shadow-xs`}
                    >
                      {loading ? (
                        "Traitement…"
                      ) : (
                        <>
                          <span className="flex size-6 items-center justify-center rounded bg-white p-0.5 shrink-0 overflow-hidden shadow-2xs">
                            {selectedOperateurInfo && (
                              <img
                                src={selectedOperateurInfo.logo}
                                alt=""
                                className="size-full object-contain"
                              />
                            )}
                          </span>
                          <span>Payer avec {selectedOperateur}</span>
                          <ArrowRight className="size-4 ml-0.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* ── Colonne droite : avantages + infos ── */}
        <div className="space-y-4">
          {/* Ce qui est inclus */}
          <div className="rounded-2xl border border-black/[0.07] bg-white p-5 shadow-xs">
            <h3 className="text-sm font-semibold text-ink mb-3">
              Ce qui est inclus
            </h3>
            <ul className="space-y-2.5">
              {AVANTAGES.map((avantage) => (
                <li key={avantage} className="flex items-start gap-2.5">
                  <CheckCheck className="size-4 text-brand shrink-0 mt-0.5" />
                  <span className="text-xs leading-relaxed text-ink">
                    {avantage}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Infos importantes */}
          <div className="rounded-2xl border border-black/[0.07] bg-white p-5 shadow-xs space-y-4">
            <h3 className="text-sm font-semibold text-ink">À savoir</h3>

            <div className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface">
                <Clock className="size-4 text-brand" />
              </span>
              <div>
                <p className="text-xs font-semibold text-ink">
                  Fin d&apos;abonnement
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                  Vos publications restent visibles gratuitement même après
                  expiration. Aucun contenu n&apos;est perdu.
                </p>
              </div>
            </div>

            <div className="h-px bg-black/[0.06]" />

            <div className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface">
                <Video className="size-4 text-brand" />
              </span>
              <div>
                <p className="text-xs font-semibold text-ink">Palier vidéo</p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                  Vidéo de présentation courte incluse (≈ 2 min). Liens YouTube
                  / Facebook sans limite.
                </p>
              </div>
            </div>

            <div className="h-px bg-black/[0.06]" />

            <div className="flex items-start gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface">
                <HelpCircle className="size-4 text-brand" />
              </span>
              <div>
                <p className="text-xs font-semibold text-ink">
                  Certification officielle
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                  Le badge vérifié est attribué après examen de vos documents
                  officiels.
                </p>
              </div>
            </div>
          </div>

          {/* Sécurité paiement */}
          <div className="flex items-center gap-2 rounded-xl border border-black/[0.07] bg-surface px-4 py-3">
            <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
            <p className="text-[11px] text-muted leading-relaxed">
              Paiement 100 % sécurisé via les opérateurs Mobile Money agréés en
              République Démocratique du Congo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
