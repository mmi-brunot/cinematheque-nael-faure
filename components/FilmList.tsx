import { FilmGrid } from "@/components/FilmGrid";
import { getFilmsByGenre } from "@/lib/api";
import { slugify } from "@/lib/slug";

type Props = { genre?: string; q?: string };

// Exo 1 : l'ancien FilmsClient, réécrit en Server Component async.
// Plus d'effet, plus d'état, plus de directive client : le HTML arrive rempli.
// Exo 3 : filtre par genre (en cache, une entrée par genre) puis par titre.
export async function FilmList({ genre, q = "" }: Props) {
  const films = await getFilmsByGenre(genre);
  const query = slugify(q);
  const results = query
    ? films.filter((f) => slugify(f.title).includes(query))
    : films;

  return <FilmGrid films={results} />;
}
