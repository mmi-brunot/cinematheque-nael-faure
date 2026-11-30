import type { Metadata } from "next";
import { SeanceControls } from "@/components/SeanceControls";

export const metadata: Metadata = { title: "Mes séances" };

// H5 (S1), déplacée dans (site) à l'exo 1
export default function SeancesPage() {
  return <SeanceControls />;
}
