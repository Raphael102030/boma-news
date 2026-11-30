import type { Metadata } from "next";
import Link from "next/link";
import { SlidersHorizontal } from "lucide-react";
import { BackButton } from "@/components/habitant/back-button";
import { NotificationList } from "@/components/habitant/notification-list";
import { NOTIFICATIONS } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Notifications" };

export const instant = false;

export default function NotificationsPage() {
  return (
    <>
      <header className="flex items-center gap-2 px-4 pb-4 pt-4 sm:px-6">
        <BackButton />
        <h1 className="flex-1 text-2xl font-semibold tracking-tight">Notifications</h1>
        <Link
          href="/notifications/preferences"
          aria-label="Préférences de notifications"
          className="flex size-10 items-center justify-center rounded-xl text-ink transition-colors hover:bg-surface"
        >
          <SlidersHorizontal className="size-5" aria-hidden />
        </Link>
      </header>
      <NotificationList items={NOTIFICATIONS} />
    </>
  );
}
