import type { Film } from "@/lib/types";
import { FilmCard } from "@/components/FilmCard";

// Grille partagée par /films, /recherche et /realisateurs/[nom]
export function FilmGrid({ films }: { films: Film[] }) {
  if (films.length === 0) {
    return <p role="status">Aucun film trouvé.</p>;
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {films.map((film) => (
        <li key={film.id}>
          <FilmCard film={film} />
        </li>
      ))}
    </ul>
  );
}
