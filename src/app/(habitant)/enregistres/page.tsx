import type { Metadata } from "next";
import { BackButton } from "@/components/habitant/back-button";
import { SavedList } from "@/components/habitant/saved-list";

export const metadata: Metadata = { title: "Enregistrés" };

export const instant = false;

export default function EnregistresPage() {
  return (
    <>
      <header className="px-4 pb-4 pt-4 sm:px-6">
        <div className="flex items-center gap-2">
          <BackButton fallback="/moi" />
          <h1 className="text-2xl font-semibold tracking-tight">Enregistrés</h1>
        </div>
        <p className="mt-1 text-sm text-muted">
          Retrouvez les articles, annonces et vidéos que vous avez mis de côté.
        </p>
      </header>
      <section className="px-4 pb-8 sm:px-6">
        <SavedList />
      </section>
    </>
  );
}
