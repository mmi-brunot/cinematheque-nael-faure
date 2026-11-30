import films from "@/data/films.json";
import { slugify } from "@/lib/slug";
import type { Film } from "@/lib/types";

const catalogue = films as Film[];

export function getFilms(): Film[] {
  return catalogue;
}

export function getFilm(slug: string): Film | undefined {
  return catalogue.find((film) => film.slug === slug);
}

/** Films dont le réalisateur correspond au slug donné (exo 4). */
export function getFilmsByDirector(nom: string): Film[] {
  return catalogue.filter((film) => slugify(film.director) === nom);
}

/** Un film tiré au hasard (exo 4, /film-du-jour). */
export function getRandomFilm(): Film {
  return catalogue[Math.floor(Math.random() * catalogue.length)];
}

/** Films dont le titre contient la recherche, sans tenir compte des accents (exo 4). */
export function searchFilms(query: string): Film[] {
  const normalizedQuery = slugify(query);
  if (!normalizedQuery) return [];
  return catalogue.filter((film) =>
    slugify(film.title).includes(normalizedQuery),
  );
}
