import type { Metadata } from "next";
import { Suspense } from "react";
import { SeanceControls } from "@/components/SeanceControls";
import { getFilms } from "@/lib/data";

export const metadata: Metadata = { title: "Mes séances" };

// S5 : la liste des films vient de la base (Server Component), puis elle est
// passée au composant client, qui ne fait plus que gérer les boutons.
export default function SeancesPage() {
  return (
    <Suspense fallback={<p role="status">Chargement des films…</p>}>
      <SeancesList />
    </Suspense>
  );
}

async function SeancesList() {
  const films = await getFilms();
  return <SeanceControls films={films.map(({ id, title }) => ({ id, title }))} />;
}