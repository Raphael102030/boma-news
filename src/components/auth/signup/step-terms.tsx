"use client";

import { useState } from "react";
import { ChevronRight, FileText, Loader2 } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { LEGAL_DOCUMENTS, type LegalDocId, type LegalDocument } from "@/lib/legal";
import { AuthHeading } from "../auth-heading";
import { DocumentDialog } from "./document-dialog";
import { StepHeader } from "./step-header";
import type { StepProps } from "./types";

type StepTermsProps = StepProps & {
  onBack: () => void;
  onSubmit: () => void;
  loading: boolean;
  error?: string;
};

const toggleIn = <T,>(list: T[], value: T, on: boolean) =>
  on ? (list.includes(value) ? list : [...list, value]) : list.filter((v) => v !== value);

export function StepTerms({ data, patch, onBack, onSubmit, loading, error }: StepTermsProps) {
  const [openDoc, setOpenDoc] = useState<LegalDocument | null>(null);

  const total = LEGAL_DOCUMENTS.length;
  const accepted = data.acceptedDocs.length;
  const canSubmit = accepted === total && !loading;

  function open(doc: LegalDocument) {
    setOpenDoc(doc);
    // Ouvrir le document le marque comme lu (condition pour pouvoir l’accepter)
    patch({ readDocs: toggleIn<LegalDocId>(data.readDocs, doc.id, true) });
  }

  return (
    <>
      <StepHeader step={4} label="Conditions" onBack={onBack} />
      <AuthHeading
        title="Dernière étape"
        subtitle="Ouvrez chaque document pour pouvoir l’accepter."
      />

      <p className="mt-6 text-sm font-medium text-muted" aria-live="polite">
        {accepted} sur {total} acceptées
      </p>

      <ul className="mt-3 space-y-3">
        {LEGAL_DOCUMENTS.map((doc) => {
          const read = data.readDocs.includes(doc.id);
          return (
            <li key={doc.id} className="rounded-2xl border border-black/10 bg-white p-4 shadow-xs">
              <button
                type="button"
                onClick={() => open(doc)}
                className="flex w-full items-center gap-3 text-left"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <FileText className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold leading-snug">{doc.title}</span>
                  <span className="block text-[13px] text-muted">
                    Version {doc.version} · {doc.readTime}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center text-[13px] font-medium text-brand">
                  Lire le document
                  <ChevronRight className="size-4" aria-hidden />
                </span>
              </button>

              <div className="mt-3 border-t border-black/5 pt-3">
                <Checkbox
                  checked={data.acceptedDocs.includes(doc.id)}
                  disabled={!read}
                  onChange={(v) =>
                    patch({ acceptedDocs: toggleIn<LegalDocId>(data.acceptedDocs, doc.id, v) })
                  }
                >
                  {read ? "J’ai lu et j’accepte" : "Ouvrez le document pour l’accepter"}
                </Checkbox>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 rounded-2xl bg-surface p-4">
        <Checkbox checked={data.receiveNews} onChange={(v) => patch({ receiveNews: v })}>
          <span className="block font-medium">Nouveautés BomaNews</span>
          <span className="block text-[13px] text-muted">
            Recevoir les communications (facultatif)
          </span>
        </Checkbox>
      </div>

      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-live/10 px-4 py-3 text-[13px] text-live">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={onSubmit}
        disabled={!canSubmit}
        className={`${buttonStyles("primary")} mt-6`}
      >
        {loading && <Loader2 className="size-[18px] animate-spin" aria-hidden />}
        {loading ? "Création du compte…" : "Créer mon compte"}
      </button>

      <DocumentDialog doc={openDoc} onClose={() => setOpenDoc(null)} />
    </>
  );
}
