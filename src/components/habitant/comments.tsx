"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import type { Commentaire } from "@/lib/mock-data";
import { Avatar } from "./avatar";

const MAX = 280;

export function Comments({ initial, currentUser }: { initial: Commentaire[]; currentUser: string }) {
  const [items, setItems] = useState(initial);
  const [text, setText] = useState("");

  function submit(e: FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    // TODO : envoyer à l’API puis recharger la liste
    setItems((list) => [...list, { id: `local-${Date.now()}`, auteur: currentUser, texte: value }]);
    setText("");
  }

  return (
    <section id="commentaires" aria-labelledby="commentaires-titre" className="scroll-mt-4">
      <h2 id="commentaires-titre" className="text-base font-semibold">
        Commentaires <span className="font-normal text-muted">{items.length}</span>
      </h2>

      {items.length === 0 ? (
        <p className="mt-3 text-sm text-muted">Soyez le premier à commenter.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {items.map((c) => (
            <li key={c.id} className="flex gap-3">
              <Avatar name={c.auteur} size="sm" />
              <div className="min-w-0">
                <p className="text-sm font-semibold">{c.auteur}</p>
                <p className="text-sm leading-relaxed text-ink/90">{c.texte}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={submit} className="mt-5 flex items-center gap-2">
        <label htmlFor="nouveau-commentaire" className="sr-only">
          Ajouter un commentaire
        </label>
        <input
          id="nouveau-commentaire"
          value={text}
          maxLength={MAX}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ajouter un commentaire"
          autoComplete="off"
          className="h-11 min-w-0 flex-1 rounded-full bg-surface px-4 text-[15px] placeholder:text-muted/70 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand/15"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          aria-label="Publier le commentaire"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send className="size-[18px]" aria-hidden />
        </button>
      </form>
    </section>
  );
}
