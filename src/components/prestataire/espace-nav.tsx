"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CreditCard,
  LayoutDashboard,
  Newspaper,
  Plus,
  Store,
} from "lucide-react";

export const PRO_ITEMS = [
  {
    href: "/espace",
    label: "Vue d’ensemble",
    description: "Statistiques, audience et activité",
    icon: LayoutDashboard,
  },
  {
    href: "/espace/publications",
    label: "Publications",
    description: "Gérer vos contenus et publicités",
    icon: Newspaper,
  },
  {
    href: "/espace/publier",
    label: "Publier",
    description: "Créer une annonce, vidéo ou direct",
    icon: Plus,
  },
  {
    href: "/espace/abonnement",
    label: "Abonnement",
    description: "Formules actives et Mobile Money",
    icon: CreditCard,
  },
  {
    href: "/espace/profil",
    label: "Profil organisation",
    description: "Coordonnées, bio et réseaux sociaux",
    icon: Store,
  },
];

/**
 * Barre d'onglets Studio Pro Desktop (≥ md) :
 * - Sur grand écran : pilules épurées et sobres.
 * - Sur mobile (< md) : masquée car le menu hamburger se trouve désormais directement
 *   tout en haut à droite dans l'en-tête mobile (EspaceHeader).
 */
export function EspaceNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigation espace pro"
      className="hidden md:flex flex-wrap gap-2 pb-2"
    >
      {PRO_ITEMS.map(({ href, label, icon: Icon }) => {
        const active =
          pathname === href ||
          (href !== "/espace" && pathname.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-all ${
              active
                ? "border-brand bg-brand text-white shadow-xs"
                : "border-black/10 bg-white text-ink hover:bg-surface hover:border-black/20"
            }`}
          >
            <Icon className="size-3.5" aria-hidden />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
