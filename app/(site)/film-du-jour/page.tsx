import type { Metadata } from "next";
import { FilmCard } from "@/components/FilmCard";
import { getRandomFilm } from "@/lib/films";

export const metadata: Metadata = { title: "Film du jour" };

// Exo 4, le piège : Math.random() ne lit rien de la requête, donc la page
// est ○ Static. Le tirage a lieu UNE fois, pendant npm run build : tous les
// visiteurs voient le même film, même en rechargeant, jusqu'au prochain build.
// (Math.random() est dans lib/films.ts : la règle ESLint react-hooks/purity
// refuse une fonction impure appelée directement dans le rendu.)
export default function FilmOfTheDayPage() {
  const film = getRandomFilm();

  return (
    <section className="max-w-sm space-y-6">
      <h1 className="text-3xl font-bold">Film du jour</h1>
      <FilmCard film={film} />
    </section>
  );
}
