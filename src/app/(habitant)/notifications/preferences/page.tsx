import type { Metadata } from "next";
import { BackButton } from "@/components/habitant/back-button";
import { NotificationPreferences } from "@/components/habitant/notification-preferences";

export const metadata: Metadata = { title: "Préférences de notifications" };

export const instant = false;

export default function NotificationPreferencesPage() {
  return (
    <>
      <header className="px-4 pb-4 pt-4 sm:px-6">
        <div className="flex items-center gap-2">
          <BackButton fallback="/notifications" />
          <h1 className="text-2xl font-semibold tracking-tight">Préférences</h1>
        </div>
        <p className="mt-1 text-sm text-muted">Choisissez ce pour quoi BomaNews vous prévient.</p>
      </header>
      <section className="px-4 sm:px-6">
        <NotificationPreferences />
      </section>
    </>
  );
}
