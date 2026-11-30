"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";

export function FollowButton({ initial = false, name }: { initial?: boolean; name: string }) {
  const [following, setFollowing] = useState(initial);

  // TODO : appeler l’API (suivre / ne plus suivre)
  return (
    <button
      type="button"
      onClick={() => setFollowing((v) => !v)}
      aria-pressed={following}
      aria-label={following ? `Ne plus suivre ${name}` : `Suivre ${name}`}
      className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
        following
          ? "border border-brand/30 bg-white text-brand hover:bg-brand-soft"
          : "bg-brand text-white hover:bg-brand-dark"
      }`}
    >
      {following ? <Check className="size-4" aria-hidden /> : <Plus className="size-4" aria-hidden />}
      {following ? "Suivi" : "Suivre"}
    </button>
  );
}
