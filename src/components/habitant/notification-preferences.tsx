"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";

const OPTIONS = [
  { id: "directs", label: "Directs", description: "Quand un prestataire que vous suivez passe en direct." },
  { id: "annonces", label: "Annonces officielles", description: "Avis de la mairie et des institutions de Boma." },
  { id: "publications", label: "Publications des suivis", description: "Nouveaux articles, vidéos et annonces." },
  { id: "commentaires", label: "Commentaires", description: "Réponses et activité sur vos commentaires." },
] as const;

type Id = (typeof OPTIONS)[number]["id"];

/** TODO : enregistrer ces choix via l’API (pour l’instant, état local uniquement). */
export function NotificationPreferences() {
  const [prefs, setPrefs] = useState<Record<Id, boolean>>({
    directs: true,
    annonces: true,
    publications: true,
    commentaires: true,
  });

  return (
    <ul className="divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/10">
      {OPTIONS.map((o) => (
        <li key={o.id}>
          <Switch
            checked={prefs[o.id]}
            onChange={(v) => setPrefs((p) => ({ ...p, [o.id]: v }))}
            label={o.label}
            description={o.description}
          />
        </li>
      ))}
    </ul>
  );
}
