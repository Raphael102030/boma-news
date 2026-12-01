import type { Metadata } from "next";
import { BackButton } from "@/components/habitant/back-button";
import { SettingsView } from "@/components/habitant/settings-view";

export const metadata: Metadata = { title: "Paramètres" };

export const instant = false;

export default function ParametresPage() {
  return (
    <>
      <header className="px-4 pb-4 pt-4 sm:px-6">
        <div className="flex items-center gap-2">
          <BackButton fallback="/moi" />
          <h1 className="text-2xl font-semibold tracking-tight">Paramètres</h1>
        </div>
        <p className="mt-1 text-sm text-muted">
          Gérez votre profil, vos préférences et la sécurité de votre compte.
        </p>
      </header>
      <section className="px-4 pb-8 sm:px-6">
        <SettingsView />
      </section>
    </>
  );
}
