import { Suspense } from "react";
import Link from "next/link";
import { Avatar } from "@/components/habitant/avatar";
import { DesktopRail } from "@/components/habitant/desktop-rail";
import { BottomNav, SideNav } from "@/components/habitant/nav-links";
import { Logo } from "@/components/ui/logo";
import { CURRENT_USER } from "@/lib/mock-data";

/** Espace habitant : fond moderne, vraie responsivité fluide sans espaces vides excessifs à gauche et droite. */
export default function HabitantLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-[#f4f7fc] text-ink antialiased">
      <div className="relative z-10 flex min-h-dvh w-full">
        {/* 1. Barre latérale gauche (tablette et ordinateur ≥ md) */}
        <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col justify-between border-r border-black/[0.08] bg-white px-4 py-6 shadow-xs md:flex lg:w-72">
          <div>
            <div className="px-2">
              <Logo href="/fil" />
            </div>
            <Suspense fallback={<div className="mt-8 h-60" aria-hidden />}>
              <SideNav />
            </Suspense>
          </div>

          {/* Profil utilisateur en bas de la barre latérale */}
          <Link
            href="/moi"
            className="flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-surface/50 p-2.5 shadow-xs transition-colors hover:bg-surface"
          >
            <Avatar name={CURRENT_USER.nom} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">{CURRENT_USER.nom}</p>
              <p className="truncate text-xs text-muted">Quartier {CURRENT_USER.quartier} · Boma</p>
            </div>
          </Link>
        </aside>

        {/* 2. Zone de contenu centrale fluide (prend l'espace disponible sans bandes vides inutiles) */}
        <div className="flex min-w-0 flex-1 justify-center px-3.5 py-4 pb-24 sm:px-6 sm:py-6 md:pb-10 lg:px-8">
          <main className="w-full max-w-4xl min-w-0">{children}</main>
        </div>

        {/* 3. Colonne latérale droite (widgets, direct, suggestions ≥ xl) */}
        <DesktopRail />

        {/* Barre du bas mobile (< md) */}
        <Suspense
          fallback={
            <div
              aria-hidden
              className="fixed inset-x-0 bottom-0 z-30 h-16 border-t border-black/5 bg-white/95 backdrop-blur-md md:hidden"
            />
          }
        >
          <BottomNav />
        </Suspense>
      </div>
    </div>
  );
}
