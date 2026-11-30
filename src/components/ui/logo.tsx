import Link from "next/link";
import { Newspaper } from "lucide-react";

export function Logo({ className = "", href = "/" }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      aria-label="BomaNews, accueil"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-brand text-white shadow-brand">
        <Newspaper className="size-[18px]" strokeWidth={2.25} aria-hidden />
      </span>
      <span className="text-[19px] font-semibold tracking-tight text-ink">
        Boma<span className="text-brand">News</span>
      </span>
    </Link>
  );
}
