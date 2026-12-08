import type { Metadata } from "next";
import { FilmCard } from "@/components/FilmCard";
import { getRandomFilm } from "@/lib/data";

export const metadata: Metadata = { title: "Film du jour" };

// S5 : le tirage se fait dans la base (lib/data.ts). Une requête Prisma non
// mise en cache rend déjà la page dynamique : un nouveau film à chaque visite.
// loading.tsx fournit le <Suspense> demandé par Cache Components.
export default async function FilmOfTheDayPage() {
  const film = await getRandomFilm();

  return (
    <section className="max-w-sm space-y-6">
      <h1 className="text-3xl font-bold">Film du jour</h1>
      {film ? <FilmCard film={film} /> : <p>Aucun film au catalogue.</p>}
    </section>
  );
}