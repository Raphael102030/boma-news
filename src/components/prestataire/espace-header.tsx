"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronRight,
  Menu,
  Plus,
  Store,
  X,
} from "lucide-react";
import { Avatar } from "@/components/habitant/avatar";
import { categoryLabel } from "@/components/habitant/category-meta";
import { VerifiedBadge } from "@/components/habitant/verified-badge";
import { Logo } from "@/components/ui/logo";
import { formatCount } from "@/lib/format";
import { getCurrentPrestataire } from "@/lib/mock-data";
import { PRO_ITEMS } from "./espace-nav";

/**
 * En-tête mobile Studio Pro (< md) :
 * - Hauteur aérée (h-16 / 64px)
 * - Fond propre sans dégradé excessif
 * - Vrai menu hamburger latéral avec liens standards et sobres
 */
export function EspaceHeader() {
  const pathname = usePathname();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const prestataire = getCurrentPrestataire();

  // Fermer le volet lors de tout changement de navigation
  useEffect(() => {
    setMenuOuvert(false);
  }, [pathname]);

  // Bloquer le scroll d'arrière-plan quand le tiroir est ouvert
  useEffect(() => {
    if (menuOuvert) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOuvert]);

  // Fermer avec la touche Échap
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOuvert(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* ── BARRE SUPÉRIEURE FIXE (MOBILE < md) ── (hauteur augmentée à h-16 / 64px, fond blanc épuré) */}
      <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-black/[0.08] bg-white px-4 sm:px-6 md:hidden">
        {/* À gauche : Logo officiel + badge Studio Pro sobre */}
        <div className="flex min-w-0 items-center gap-2.5">
          <Logo href="/espace" />
          <span className="hidden rounded-full border border-black/10 bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted min-[360px]:inline-flex">
            Studio Pro
          </span>
        </div>

        {/* À droite : Bouton hamburger circulaire moderne (border-radius 50%) */}
        <button
          type="button"
          onClick={() => setMenuOuvert((prev) => !prev)}
          title={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
          aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOuvert}
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-xs transition-colors hover:border-brand/40 hover:text-brand active:scale-95"
        >
          {menuOuvert ? (
            <X className="size-5" strokeWidth={2.2} />
          ) : (
            <Menu className="size-5" strokeWidth={2.2} />
          )}
        </button>
      </header>

      {/* ── VRAI MENU HAMBURGER LATÉRAL (DRAWER SIMPLE ET SANS DÉGRADÉS) ── */}
      <div className="md:hidden">
        {/* Arrière-plan sombre (fade in / out) */}
        <div
          className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ease-in-out ${
            menuOuvert ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setMenuOuvert(false)}
          aria-hidden="true"
        />

        {/* Volet latéral droit coulissant */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation Studio Pro"
          className={`fixed inset-y-0 right-0 z-50 flex h-dvh w-[82vw] max-w-sm flex-col bg-white shadow-xl transition-transform duration-300 ease-out ${
            menuOuvert ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* 1. En-tête profil sobre et blanc (sans linear-gradient) */}
          <div className="border-b border-black/[0.08] bg-white p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar name={prestataire?.nom ?? "Studio Pro"} size="md" />
                <div className="min-w-0">
                  <p className="flex items-center gap-1 text-sm font-semibold text-ink">
                    <span className="truncate">{prestataire?.nom ?? "Mon Organisation"}</span>
                    {prestataire?.verifie && <VerifiedBadge className="size-4 shrink-0" />}
                  </p>
                  <p className="truncate text-xs text-muted">
                    {prestataire ? categoryLabel(prestataire.categorie) : "Prestataire"} · Boma
                  </p>
                  {prestataire && (
                    <p className="mt-0.5 text-[11px] font-medium text-brand">
                      {formatCount(prestataire.abonnes)} abonnés
                    </p>
                  )}
                </div>
              </div>

              {/* Bouton de fermeture circulaire */}
              <button
                type="button"
                onClick={() => setMenuOuvert(false)}
                title="Fermer le menu"
                aria-label="Fermer le menu"
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-muted transition-colors hover:text-ink active:scale-95"
              >
                <X className="size-4" strokeWidth={2.2} />
              </button>
            </div>
          </div>

          {/* 2. Corps : Liens normaux et standards (style liste propre) */}
          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
            <nav aria-label="Liens Studio Pro" className="space-y-1">
              {PRO_ITEMS.map(({ href, label, icon: Icon }) => {
                const active =
                  pathname === href ||
                  (href !== "/espace" && pathname.startsWith(`${href}/`));

                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMenuOuvert(false)}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm transition-colors ${
                      active
                        ? "bg-brand-soft text-brand font-semibold"
                        : "text-ink hover:bg-surface font-normal"
                    }`}
                  >
                    <Icon
                      className={`size-5 shrink-0 ${
                        active ? "text-brand" : "text-muted"
                      }`}
                      strokeWidth={active ? 2.3 : 1.9}
                    />
                    <span className="flex-1 truncate">{label}</span>
                    {active && (
                      <span className="size-1.5 rounded-full bg-brand shrink-0" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Séparateur discret */}
            <div className="border-t border-black/[0.08] pt-3 px-1 space-y-2">
              {/* Bouton Publier standard */}
              <Link
                href="/espace/publier"
                onClick={() => setMenuOuvert(false)}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-brand px-4 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-brand-dark"
              >
                <Plus className="size-4" />
                <span>Nouvelle publication</span>
              </Link>

              {/* Revenir au fil habitant */}
              <Link
                href="/fil"
                onClick={() => setMenuOuvert(false)}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-medium text-muted hover:bg-surface hover:text-ink transition-colors"
              >
                <Store className="size-4" />
                <span>Revenir à l’espace habitant</span>
              </Link>
            </div>
          </div>

          {/* 3. Pied de page discret */}
          <div className="border-t border-black/[0.06] bg-white p-3.5 text-center">
            <p className="text-[11px] text-muted">
              BomaNews Studio Pro · Boma
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
