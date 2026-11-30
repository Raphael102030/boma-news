import Link from "next/link";
import { formatCount } from "@/lib/format";
import type { Prestataire } from "@/lib/mock-data";
import { Avatar } from "./avatar";
import { FollowButton } from "./follow-button";
import { categoryLabel } from "./category-meta";
import { VerifiedBadge } from "./verified-badge";

export function PrestataireRow({ p, following }: { p: Prestataire; following: boolean }) {
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white p-3.5">
      <Link href={`/prestataire/${p.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
        <Avatar name={p.nom} />
        <span className="min-w-0">
          <span className="flex items-center gap-1 text-[15px] font-semibold">
            <span className="truncate">{p.nom}</span>
            {p.verifie && <VerifiedBadge />}
          </span>
          <span className="block truncate text-[13px] text-muted">
            {categoryLabel(p.categorie)} · {formatCount(p.abonnes)} abonnés
          </span>
        </span>
      </Link>
      <FollowButton initial={following} name={p.nom} />
    </li>
  );
}
