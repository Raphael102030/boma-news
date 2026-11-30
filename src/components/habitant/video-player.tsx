"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Pause, Play, RotateCcw } from "lucide-react";
import { formatDuree } from "@/lib/format";
import { LivePill } from "./publication-card";

type Props = {
  titre: string;
  direct: boolean;
  /** Durée de l’aperçu en secondes (ignorée pour un direct). */
  dureeSecondes: number;
  lienExterne?: { label: string; url: string };
};

/**
 * Lecteur d’aperçu. Pour l’instant la lecture est simulée (compteur) :
 * TODO — brancher un vrai <video> / flux dès que l’API fournit l’URL,
 * puis gérer les paliers d’accès côté serveur.
 */
export function VideoPlayer({ titre, direct, dureeSecondes, lienExterne }: Props) {
  const [lecture, setLecture] = useState(false);
  const [ecoule, setEcoule] = useState(0);

  const fini = !direct && dureeSecondes > 0 && ecoule >= dureeSecondes;

  useEffect(() => {
    if (!lecture || direct || fini) return;
    const id = setInterval(() => setEcoule((e) => Math.min(e + 1, dureeSecondes)), 1000);
    return () => clearInterval(id);
  }, [lecture, direct, fini, dureeSecondes]);

  const pct = dureeSecondes > 0 ? (ecoule / dureeSecondes) * 100 : 0;

  function rejouer() {
    setEcoule(0);
    setLecture(true);
  }

  return (
    <div
      role="group"
      aria-label={`Lecteur : ${titre}`}
      className="relative aspect-video overflow-hidden rounded-2xl bg-slate-900 text-white"
    >
      {fini ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-brand-navy/85 px-6 text-center">
          <p className="text-base font-semibold">Fin de l’aperçu</p>
          <div className="flex flex-wrap justify-center gap-2">
            {lienExterne && (
              <a
                href={lienExterne.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-brand"
              >
                <ExternalLink className="size-4" aria-hidden />
                {lienExterne.label}
              </a>
            )}
            <button
              type="button"
              onClick={rejouer}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/40 px-5 text-sm font-semibold"
            >
              <RotateCcw className="size-4" aria-hidden />
              Revoir
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setLecture((v) => !v)}
          aria-label={lecture ? "Mettre en pause" : "Lire la vidéo"}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span
            className={`flex size-16 items-center justify-center rounded-full bg-white/95 text-brand shadow-lg transition-opacity ${
              lecture ? "opacity-0 hover:opacity-100 focus-visible:opacity-100" : "opacity-100"
            }`}
          >
            {lecture ? (
              <Pause className="size-7 fill-current" aria-hidden />
            ) : (
              <Play className="size-7 translate-x-0.5 fill-current" aria-hidden />
            )}
          </span>
        </button>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-black/60 px-3 pb-3 pt-3">
        {direct ? (
          <LivePill />
        ) : (
          <>
            <div className="mb-1.5 flex justify-between text-xs font-medium">
              <span>Aperçu</span>
              <span className="tabular-nums">
                {formatDuree(ecoule)} / {formatDuree(dureeSecondes)}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label="Progression de l’aperçu"
              aria-valuemin={0}
              aria-valuemax={dureeSecondes}
              aria-valuenow={ecoule}
              className="h-1 overflow-hidden rounded-full bg-white/30"
            >
              <div className="h-full rounded-full bg-red-600 transition-all" style={{ width: `${pct}%` }} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
