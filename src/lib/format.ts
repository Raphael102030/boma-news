const compact = new Intl.NumberFormat("fr-FR", { notation: "compact", maximumFractionDigits: 1 });

/** 1240 → « 1,2 k » */
export const formatCount = (n: number) => compact.format(n);

/** Minuscules sans accents : « Église » → « eglise » (recherche tolérante). */
export const normalize = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** « 2:00 » → 120 (secondes). Renvoie 0 si le format est inconnu. */
export function parseDuree(d?: string) {
  const m = d ? /^(\d+):(\d{2})$/.exec(d.trim()) : null;
  return m ? Number(m[1]) * 60 + Number(m[2]) : 0;
}

/** 75 → « 1:15 » */
export function formatDuree(total: number) {
  const s = Math.max(0, Math.floor(total));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
