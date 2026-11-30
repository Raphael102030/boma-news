import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORY_ICONS } from "@/components/habitant/category-meta";
import { PageHeader } from "@/components/habitant/page-header";
import { CATEGORIES } from "@/lib/constants";
import { countByCategory } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Catégories" };

export const instant = false;

export default function CategoriesPage() {
  return (
    <>
      <PageHeader title="Catégories" subtitle="Toute la vie de Boma, classée pour vous." />
      <ul className="grid grid-cols-2 gap-3 px-4 sm:grid-cols-2 sm:px-6 md:grid-cols-3">
        {CATEGORIES.map(({ id, label }) => {
          const Icon = CATEGORY_ICONS[id];
          const count = countByCategory(id);
          return (
            <li key={id}>
              <Link
                href={`/fil?cat=${id}`}
                className="flex h-full flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4 transition-colors hover:bg-surface/60"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-[15px] font-semibold leading-snug">{label}</span>
                  <span className="block text-[13px] text-muted">
                    {count} publication{count > 1 ? "s" : ""}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
