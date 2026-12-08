import { FilmGrid } from "@/components/FilmGrid";
import { getFilms } from "@/lib/data";
import { slugify } from "@/lib/slug";

type Props = { genre?: string; q?: string };

// Exo 1 : l'ancien FilmsClient, réécrit en Server Component async.
// Plus d'effet, plus d'état, plus de directive client : le HTML arrive rempli.
// S3, exo 3 : filtre par genre puis par titre.
// S5, exo 2 : le genre est filtré par la base (has), une requête SQL.
export async function FilmList({ genre, q = "" }: Props) {
  const films = await getFilms(genre);
  const query = slugify(q);
  const results = query
    ? films.filter((f) => slugify(f.title).includes(query))
    : films;

  return <FilmGrid films={results} />;
}
