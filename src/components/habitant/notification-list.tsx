"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCheck, Info, Megaphone, MessageCircle, Newspaper, Radio, type LucideIcon } from "lucide-react";
import { EmptyState } from "@/components/habitant/page-header";
import { marquerCommeLues, useNotificationsLues } from "@/lib/read-notifications";
import type { NotificationItem, NotificationType } from "@/lib/mock-data";

const ICONS: Record<NotificationType, LucideIcon> = {
  direct: Radio,
  annonce: Megaphone,
  publication: Newspaper,
  commentaire: MessageCircle,
  systeme: Info,
};

type Filtre = "toutes" | "non-lues";

function Row({ n, lue }: { n: NotificationItem; lue: boolean }) {
  const Icon = ICONS[n.type];
  return (
    <li>
      <Link
        href={n.href}
        onClick={() => marquerCommeLues([n.id])}
        className={`flex gap-3.5 rounded-2xl p-3.5 transition-colors hover:bg-surface ${lue ? "" : "bg-brand-soft/60"}`}
      >
        <span
          className={`flex size-11 shrink-0 items-center justify-center rounded-full ${
            n.type === "direct" ? "bg-live/10 text-live" : "bg-brand-soft text-brand"
          }`}
        >
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className={`text-[15px] leading-snug ${lue ? "font-medium" : "font-semibold"}`}>{n.titre}</p>
          <p className="mt-0.5 line-clamp-2 text-sm text-muted">{n.texte}</p>
          <p className="mt-1 text-xs text-muted">{n.depuis}</p>
        </div>
        {!lue && <span role="img" aria-label="Non lue" className="mt-2 size-2.5 shrink-0 rounded-full bg-brand" />}
      </Link>
    </li>
  );
}

export function NotificationList({ items }: { items: NotificationItem[] }) {
  const lues = useNotificationsLues();
  const [filtre, setFiltre] = useState<Filtre>("toutes");

  const estLue = (n: NotificationItem) => n.lu || lues.includes(n.id);
  const nonLues = items.filter((n) => !estLue(n));
  const affichees = filtre === "non-lues" ? nonLues : items;
  const recentes = affichees.filter((n) => n.recent);
  const anciennes = affichees.filter((n) => !n.recent);

  const tab = (id: Filtre, label: string) => (
    <button
      key={id}
      type="button"
      role="tab"
      aria-selected={filtre === id}
      onClick={() => setFiltre(id)}
      className={`inline-flex h-9 items-center rounded-full border px-4 text-sm font-medium transition-colors ${
        filtre === id ? "border-brand bg-brand text-white" : "border-black/10 bg-white text-ink hover:bg-surface"
      }`}
    >
      {label}
      {id === "non-lues" && nonLues.length > 0 ? ` (${nonLues.length})` : ""}
    </button>
  );

  const section = (titre: string, liste: NotificationItem[]) =>
    liste.length > 0 && (
      <section className="mt-5">
        <h2 className="mb-1.5 px-1 text-sm font-semibold text-muted">{titre}</h2>
        <ul className="space-y-1">
          {liste.map((n) => (
            <Row key={n.id} n={n} lue={estLue(n)} />
          ))}
        </ul>
      </section>
    );

  return (
    <div className="px-4 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <div role="tablist" aria-label="Filtrer les notifications" className="flex gap-2">
          {tab("toutes", "Toutes")}
          {tab("non-lues", "Non lues")}
        </div>
        <button
          type="button"
          onClick={() => marquerCommeLues(items.map((n) => n.id))}
          disabled={nonLues.length === 0}
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-brand transition-colors hover:bg-brand-soft disabled:cursor-not-allowed disabled:text-muted disabled:hover:bg-transparent"
        >
          <CheckCheck className="size-4" aria-hidden />
          Tout lire
        </button>
      </div>

      {affichees.length === 0 ? (
        <div className="mt-5">
          <EmptyState
            title={filtre === "non-lues" ? "Tout est lu" : "Aucune notification"}
            text="Suivez des prestataires pour être prévenu de leurs publications et directs."
          />
        </div>
      ) : (
        <>
          {section("Récentes", recentes)}
          {section("Plus tôt", anciennes)}
        </>
      )}
    </div>
  );
}
