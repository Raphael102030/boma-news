"use client";

import { useRef } from "react";

type HorizontalScrollProps = {
  label: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * Barre de filtres à défilement horizontal linéaire (mobile et desktop).
 * Reste strictement contenue dans son parent et permet le défilement à la molette sur ordinateur.
 */
export function HorizontalScroll({ label, className = "", children }: HorizontalScrollProps) {
  const ref = useRef<HTMLElement>(null);

  function handleWheel(e: React.WheelEvent<HTMLElement>) {
    const el = ref.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  }

  return (
    <nav
      ref={ref}
      aria-label={label}
      onWheel={handleWheel}
      className={`no-scrollbar flex w-full min-w-0 flex-nowrap items-center gap-2 overflow-x-auto ${className}`}
    >
      {children}
    </nav>
  );
}
