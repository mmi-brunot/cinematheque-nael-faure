import type { Metadata } from "next";
import { FilmPerformance } from "@/components/FilmPerformance";

export const metadata: Metadata = { title: "Mesure du filtrage" };

// H6 (S1), déplacée dans (site) à l'exo 1
export default function PerformancePage() {
  return <FilmPerformance />;
}
