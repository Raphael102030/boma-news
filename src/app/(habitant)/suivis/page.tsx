import type { Metadata } from "next";
import { PageHeader, EmptyState } from "@/components/habitant/page-header";
import { PrestataireRow } from "@/components/habitant/prestataire-row";
import { CURRENT_USER, PRESTATAIRES } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Suivis" };

export const instant = false;

export default function SuivisPage() {
  const suivis = PRESTATAIRES.filter((p) => CURRENT_USER.suivis.includes(p.slug));
  const adecouvrir = PRESTATAIRES.filter((p) => !CURRENT_USER.suivis.includes(p.slug));

  return (
    <>
      <PageHeader title="Suivis" subtitle="Les prestataires que vous suivez." />

      <section aria-labelledby="mes-suivis" className="px-4 sm:px-6">
        <h2 id="mes-suivis" className="sr-only">
          Mes suivis
        </h2>
        {suivis.length === 0 ? (
          <EmptyState title="Vous ne suivez personne" text="Suivez la mairie, une radio ou une église pour ne rien manquer." />
        ) : (
          <ul className="space-y-3">
            {suivis.map((p) => (
              <PrestataireRow key={p.slug} p={p} following />
            ))}
          </ul>
        )}
      </section>

      {adecouvrir.length > 0 && (
        <section aria-labelledby="a-decouvrir" className="mt-8 px-4 sm:px-6">
          <h2 id="a-decouvrir" className="mb-3 text-base font-semibold">
            À découvrir
          </h2>
          <ul className="space-y-3">
            {adecouvrir.map((p) => (
              <PrestataireRow key={p.slug} p={p} following={false} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
