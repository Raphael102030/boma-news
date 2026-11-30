"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function BackButton({ fallback = "/fil" }: { fallback?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      aria-label="Retour"
      onClick={() => (window.history.length > 1 ? router.back() : router.push(fallback))}
      className="-ml-2 flex size-10 items-center justify-center rounded-xl text-ink transition-colors hover:bg-surface"
    >
      <ArrowLeft className="size-5" aria-hidden />
    </button>
  );
}
