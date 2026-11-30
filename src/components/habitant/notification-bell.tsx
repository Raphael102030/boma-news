"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { useNotificationsLues } from "@/lib/read-notifications";

/** Cloche avec pastille : `nonLues` = ids non lues à l’ouverture (fournis par le serveur). */
export function NotificationBell({ nonLues }: { nonLues: string[] }) {
  const lues = useNotificationsLues();
  const count = nonLues.filter((id) => !lues.includes(id)).length;

  return (
    <Link
      href="/notifications"
      aria-label={count > 0 ? `Notifications, ${count} non lue${count > 1 ? "s" : ""}` : "Notifications"}
      className="relative flex size-11 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface"
    >
      <Bell className="size-[22px]" aria-hidden />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-live px-1 text-[10px] font-semibold text-white"
        >
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Link>
  );
}
