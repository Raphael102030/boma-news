import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col items-center justify-center px-6 text-center">
      <p className="text-5xl font-semibold text-brand">404</p>
      <h1 className="mt-3 text-xl font-semibold">Page introuvable</h1>
      <p className="mt-2 text-[15px] text-muted">Cette page n’existe pas ou a été déplacée.</p>
      <Link href="/fil" className={`${buttonStyles("primary")} mt-8`}>
        Retour au fil de Boma
      </Link>
    </main>
  );
}
