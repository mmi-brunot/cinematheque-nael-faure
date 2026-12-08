import { FilmGrid } from "@/components/FilmGrid";
import { getFilms } from "@/lib/data";
import { slugify } from "@/lib/slug";

type Props = { genre?: string; q?: string };

// S5 : la liste lit la base (lib/data.ts) au lieu de l'API.
// Le genre est filtré par PostgreSQL, le titre ici (sans accents).
export async function FilmList({ genre, q = "" }: Props) {
  const films = await getFilms(genre); // une requête SQL
  const query = slugify(q);
  const results = query
    ? films.filter((f) => slugify(f.title).includes(query))
    : films;

  return <FilmGrid films={results} />;
}