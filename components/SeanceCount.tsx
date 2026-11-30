"use client";

import { useSeances } from "@/components/SeanceProvider";

export function SeanceCount() {
  const { filmIds } = useSeances();
  return <span>Ma liste : {filmIds.length}</span>;
}
