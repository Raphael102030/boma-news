import {
  CalendarDays,
  Church,
  Laugh,
  Megaphone,
  Music,
  Newspaper,
  Radio,
  Sparkles,
  Store,
  type LucideIcon,
} from "lucide-react";
import { CATEGORIES, type CategoryId } from "@/lib/constants";

export const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  actualites: Newspaper,
  annonces: Megaphone,
  radio: Radio,
  eglise: Church,
  comedie: Laugh,
  musique: Music,
  commerce: Store,
  evenements: CalendarDays,
  autres: Sparkles,
};

/** Libellé court affiché sur les cartes (« Annonce officielle » pour les annonces). */
export function categoryLabel(id: CategoryId) {
  if (id === "annonces") return "Annonce officielle";
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}
