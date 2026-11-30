"use client";

import { useEffect, useRef, useState } from "react";
import { LEGAL_DOCUMENTS } from "@/lib/legal";
import { registerHabitant } from "@/lib/auth";
import { StepAccount } from "./step-account";
import { StepInterests } from "./step-interests";
import { StepProfile } from "./step-profile";
import { StepTerms } from "./step-terms";
import { StepWelcome } from "./step-welcome";
import type { SignupData } from "./types";

type Step = 1 | 2 | 3 | 4 | 5; // 5 = écran de bienvenue

const INITIAL: SignupData = {
  identifier: "",
  password: "",
  displayName: "",
  quartier: "",
  ageConfirmed: false,
  avatar: null,
  avatarPreview: null,
  interests: [],
  readDocs: [],
  acceptedDocs: [],
  receiveNews: false,
};

export function SignupWizard() {
  const [step, setStep] = useState<Step>(1);
  const [data, setData] = useState<SignupData>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  const containerRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const patch = (changes: Partial<SignupData>) => setData((d) => ({ ...d, ...changes }));
  const go = (next: Step) => setStep(next);

  // Libère l’URL locale de l’aperçu photo quand on quitte l’inscription
  const previewRef = useRef<string | null>(null);
  useEffect(() => {
    previewRef.current = data.avatarPreview;
  }, [data.avatarPreview]);
  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    };
  }, []);

  // À chaque changement d’étape : retour en haut + focus (accessibilité clavier / lecteur d’écran)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    containerRef.current?.focus();
  }, [step]);

  async function submit() {
    setError(undefined);
    setLoading(true);
    try {
      const res = await registerHabitant({
        identifier: data.identifier.trim(),
        password: data.password,
        displayName: data.displayName.trim(),
        quartier: data.quartier,
        interests: data.interests,
        receiveNews: data.receiveNews,
        avatar: data.avatar,
        acceptedDocuments: LEGAL_DOCUMENTS.map(({ id, version }) => ({ id, version })),
      });
      if (!res.ok) {
        setError(res.message);
        return;
      }
      go(5);
    } catch {
      setError("Création du compte impossible pour le moment. Réessayez.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div ref={containerRef} tabIndex={-1} className="outline-none">
      {step === 1 && <StepAccount data={data} patch={patch} onNext={() => go(2)} />}
      {step === 2 && (
        <StepProfile data={data} patch={patch} onNext={() => go(3)} onBack={() => go(1)} />
      )}
      {step === 3 && (
        <StepInterests data={data} patch={patch} onNext={() => go(4)} onBack={() => go(2)} />
      )}
      {step === 4 && (
        <StepTerms
          data={data}
          patch={patch}
          onBack={() => go(3)}
          onSubmit={submit}
          loading={loading}
          error={error}
        />
      )}
      {step === 5 && <StepWelcome />}
    </div>
  );
}
