import Link from "next/link";
import { FilmGrid } from "@/components/FilmGrid";
import { getFilms } from "@/lib/api";

const GENRES = [
  "comedie",
  "drame",
  "romance",
  "animation",
  "fantastique",
  "thriller",
  "science-fiction",
];

type SearchParams = Promise<{
  genre?: string | string[];
  q?: string | string[];
}>;

export async function FilteredFilms({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { genre, q } = await searchParams;

  // On ignore les tableaux si le paramètre est répété (?genre=a&genre=b)
  const rawGenre = typeof genre === "string" ? genre.toLowerCase() : undefined;
  const query = typeof q === "string" ? q.trim() : "";

  // Vérifie si le genre demandé fait partie de la liste connue
  const isKnownGenre = rawGenre ? GENRES.includes(rawGenre) : false;
  const selectedGenre = isKnownGenre ? rawGenre : undefined;

  const films = await getFilms();

  // Filtrage côté serveur (genre + recherche texte combinables)
  const visibles = films.filter((film) => {
    const matchGenre = selectedGenre
      ? film.genres.map((g) => g.toLowerCase()).includes(selectedGenre)
      : true;
    const matchQuery = query
      ? film.title.toLowerCase().includes(query.toLowerCase())
      : true;
    return matchGenre && matchQuery;
  });

  // Helper pour construire les URLs en conservant la recherche `q` si elle existe
  const buildHref = (targetGenre?: string) => {
    const params = new URLSearchParams();
    if (targetGenre) params.set("genre", targetGenre);
    if (query) params.set("q", query);
    const qs = params.toString();
    return qs ? `/films?${qs}` : "/films";
  };

  return (
    <div className="space-y-6">
      {/* Bonus : Formulaire GET sans JavaScript client */}
      <form action="/films" method="get" className="flex gap-2">
        {/* Garde le genre sélectionné quand on soumet une recherche */}
        {selectedGenre && (
          <input type="hidden" name="genre" value={selectedGenre} />
        )}
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Rechercher un titre…"
          className="rounded border px-3 py-1.5"
        />
        <button type="submit" className="rounded border px-4 py-1.5 font-medium">
          Rechercher
        </button>
      </form>

      {/* Navigation par genre */}
      <nav aria-label="Filtrer par genre" className="flex flex-wrap gap-3">
        <Link
          href={buildHref(undefined)}
          className={!selectedGenre ? "font-bold underline" : "opacity-75 hover:opacity-100"}
        >
          Tous
        </Link>
        {GENRES.map((g) => (
          <Link
            key={g}
            href={buildHref(g)}
            className={
              g === selectedGenre
                ? "font-bold underline"
                : "opacity-75 hover:opacity-100"
            }
          >
            {g}
          </Link>
        ))}
      </nav>

      {/* Gestion d'un genre inconnu (?genre=western) */}
      {rawGenre && !isKnownGenre && (
        <p className="text-sm opacity-80">
          Le genre « {rawGenre} » est inconnu. Affichage de tout le catalogue.
        </p>
      )}

      {/* Compteur et affichage */}
      <p className="text-sm opacity-80">{visibles.length} film(s)</p>

      {visibles.length === 0 ? (
        <p>Aucun film ne correspond à ces critères.</p>
      ) : (
        <FilmGrid films={visibles} />
      )}
    </div>
  );
}
