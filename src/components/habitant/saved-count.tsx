"use client";

import { useEnregistres } from "@/lib/saved-publications";

export function SavedCount() {
  const ids = useEnregistres();
  return <>{ids.length}</>;
}
