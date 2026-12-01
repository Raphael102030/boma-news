"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Clapperboard,
  Home,
  LayoutGrid,
  Plus,
  PlusCircle,
  Search,
  Store,
  UserCheck,
  User,
  type LucideIcon,
} from "lucide-react";
import { useNotificationsLues } from "@/lib/read-notifications";
import { CURRENT_USER, idsNotificationsNonLues } from "@/lib/mock-data";

type Item = {
  href: string;
  label: string;
  icon: LucideIcon;
  match: string[];
  badge?: boolean;
  pro?: boolean;
  isPublish?: boolean;
};

const MOBILE_ITEMS: Item[] = [
  { href: "/fil", label: "Accueil", icon: Home, match: ["/fil", "/publication", "/prestataire"] },
  { href: "/videos", label: "Vidéos", icon: Clapperboard, match: ["/videos"] },
  {
    href: CURRENT_USER.prestataire ? "/espace/publier" : "/devenir-prestataire",
    label: "Publier",
    icon: PlusCircle,
    match: ["/espace/publier", "/devenir-prestataire"],
    isPublish: true,
  },
  { href: "/suivis", label: "Suivis", icon: UserCheck, match: ["/suivis"] },
  { href: "/moi", label: "Moi", icon: User, match: ["/moi", "/enregistres", "/parametres"] },
];

const SIDE_ITEMS: Item[] = [
  { href: "/fil", label: "Accueil", icon: Home, match: ["/fil", "/publication", "/prestataire"] },
  { href: "/videos", label: "Vidéos", icon: Clapperboard, match: ["/videos"] },
  { href: "/categories", label: "Catégories", icon: LayoutGrid, match: ["/categories"] },
  { href: "/suivis", label: "Suivis", icon: UserCheck, match: ["/suivis"] },
  { href: "/recherche", label: "Recherche", icon: Search, match: ["/recherche"] },
  { href: "/notifications", label: "Notifications", icon: Bell, match: ["/notifications"], badge: true },
  { href: "/espace", label: "Studio Espace Pro", icon: Store, match: ["/espace"], pro: true },
  { href: "/moi", label: "Mon Profil", icon: User, match: ["/moi", "/enregistres", "/parametres"] },
];

function useActive() {
  const pathname = usePathname();
  return (item: Item) => item.match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}

/** Barre du bas (mobile avec bouton Publier central style YouTube). */
export function BottomNav() {
  const isActive = useActive();
  return (
    <nav
      aria-label="Navigation mobile"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.08] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 items-center">
        {MOBILE_ITEMS.map((item) => {
          const active = isActive(item);
          if (item.isPublish) {
            return (
              <li key={item.href} className="flex justify-center">
                <Link
                  href={item.href}
                  className="flex size-11 items-center justify-center rounded-full bg-brand text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-transform hover:shadow-[0_6px_20px_rgba(0,113,227,0.42)] active:scale-95"
                  aria-label="Créer une publication"
                >
                  <Plus className="size-6 stroke-[2.5]" aria-hidden />
                </Link>
              </li>
            );
          }

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  active ? "text-brand" : "text-muted hover:text-ink"
                }`}
              >
                <item.icon className="size-5" strokeWidth={active ? 2.4 : 2} aria-hidden />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Menu latéral desktop complet avec bouton Publier (style YouTube Studio). */
export function SideNav() {
  const isActive = useActive();
  const lues = useNotificationsLues();
  const nonLuesCount = idsNotificationsNonLues().filter((id) => !lues.includes(id)).length;

  return (
    <div className="mt-5 flex flex-col">
      {/* Bouton Publier pro (style pilule avec border-radius et ombre visible équilibrée) */}
      <Link
        href={CURRENT_USER.prestataire ? "/espace/publier" : "/devenir-prestataire"}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(0,113,227,0.32)] transition-all hover:bg-brand-dark hover:shadow-[0_6px_20px_rgba(0,113,227,0.42)] active:scale-95"
      >
        <Plus className="size-4" strokeWidth={2.5} />
        <span>Publier à Boma</span>
      </Link>

      <nav aria-label="Navigation principale" className="mt-6">
        <ul className="space-y-1">
          {SIDE_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${
                    active ? "bg-brand-soft text-brand font-semibold" : "text-ink hover:bg-surface"
                  }`}
                >
                  <item.icon className="size-4 shrink-0 text-muted" aria-hidden />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && nonLuesCount > 0 && (
                    <span
                      aria-hidden
                      className="flex h-5 min-w-5 items-center justify-center rounded-full bg-live px-1.5 text-[10px] font-bold text-white"
                    >
                      {nonLuesCount > 9 ? "9+" : nonLuesCount}
                    </span>
                  )}
                  {item.pro && (
                    <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand">
                      Pro
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
