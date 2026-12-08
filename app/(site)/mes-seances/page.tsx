import type { Metadata } from "next";
import { Suspense } from "react";
import { SeanceControls } from "@/components/SeanceControls";
import { getFilmTitles } from "@/lib/data";

export const metadata: Metadata = { title: "Mes séances" };

// H5 (S1). S5 : la page serveur lit les titres en base et les passe au
// composant client, qui garde son état (useReducer) dans le navigateur.
export default function SeancesPage() {
  return (
    <Suspense fallback={<p role="status">Chargement…</p>}>
      <SeancesList />
    </Suspense>
  );
}

async function SeancesList() {
  return <SeanceControls films={await getFilmTitles()} />;
}
