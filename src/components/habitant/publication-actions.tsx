"use client";

import { useState } from "react";
import { Bookmark, Heart, MessageCircle, Share2 } from "lucide-react";
import { basculerEnregistre, useEnregistres } from "@/lib/saved-publications";

type Props = { id: string; titre: string; likes: number; commentaires: number };

const pill =
  "inline-flex h-9 items-center gap-1.5 rounded-full bg-black/[0.05] px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-black/[0.09] active:scale-95";

export function PublicationActions({ id, titre, likes, commentaires }: Props) {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const enregistres = useEnregistres();
  const saved = enregistres.includes(id);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: titre, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* partage annulé */
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Bouton J'aime style YouTube */}
      <button
        type="button"
        onClick={() => setLiked((v) => !v)}
        aria-pressed={liked}
        className={`${pill} ${liked ? "bg-red-50 text-red-600" : ""}`}
      >
        <Heart
          className={`size-4 ${liked ? "fill-red-600 text-red-600" : ""}`}
          aria-hidden
        />
        <span>{likes + (liked ? 1 : 0)}</span>
      </button>

      {/* Commentaires */}
      <a href="#commentaires" className={pill}>
        <MessageCircle className="size-4 text-muted" aria-hidden />
        <span>{commentaires > 0 ? commentaires : "Commenter"}</span>
      </a>

      {/* Partager */}
      <button type="button" onClick={share} className={pill}>
        <Share2 className="size-4 text-muted" aria-hidden />
        <span aria-live="polite">{copied ? "Lien copié !" : "Partager"}</span>
      </button>

      {/* Enregistrer */}
      <button
        type="button"
        onClick={() => basculerEnregistre(id)}
        aria-pressed={saved}
        title={saved ? "Retirer des enregistrés" : "Enregistrer"}
        aria-label={saved ? "Retirer des enregistrés" : "Enregistrer"}
        className={`${pill} ${saved ? "text-brand bg-brand-soft" : ""}`}
      >
        <Bookmark className={`size-4 ${saved ? "fill-brand text-brand" : "text-muted"}`} aria-hidden />
        <span className="hidden sm:inline">{saved ? "Enregistré" : "Enregistrer"}</span>
      </button>
    </div>
  );
}
