"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import type { LegalDocument } from "@/lib/legal";

type DocumentDialogProps = {
  doc: LegalDocument | null;
  onClose: () => void;
};

export function DocumentDialog({ doc, onClose }: DocumentDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!doc) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [doc, onClose]);

  if (!doc || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="doc-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88dvh] w-full max-w-lg flex-col rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-black/5 px-6 py-5">
          <div>
            <h2 id="doc-title" className="text-lg font-semibold leading-snug">
              {doc.title}
            </h2>
            <p className="mt-0.5 text-[13px] text-muted">
              Version {doc.version} · {doc.readTime}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="-mr-2 flex size-9 shrink-0 items-center justify-center rounded-xl text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            <X className="size-5" aria-hidden />
          </button>
        </header>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h3 className="text-[15px] font-semibold">{s.heading}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
            </section>
          ))}
        </div>

        <footer className="border-t border-black/5 px-6 py-4">
          <button type="button" onClick={onClose} className={buttonStyles("primary")}>
            J’ai lu le document
          </button>
        </footer>
      </div>
    </div>,
    document.body
  );
}
