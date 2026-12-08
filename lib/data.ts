import "server-only"; // erreur de build si un Client Component importe ce fichier
import { cache } from "react";
import { db } from "@/lib/db";
import { slugify } from "@/lib/slug";

// S5 : toutes les lectures de la base sont rangées ici. Les pages appellent
// ces fonctions ; le jour où une requête change, on la corrige à un seul endroit.

// Les champs affichés par le site : exactement ceux du type Film (lib/types.ts).
const filmFields = {
  id: true,
  slug: true,
  title: true,
  year: true,
  director: true,
  genres: true,
  duration: true,
  synopsis: true,
  poster: true,
} as const;

/** Liste /films, filtrée par genre si besoin (has : la liste contient). */
export async function getFilms(genre?: string) {
  return db.film.findMany({
    where: genre ? { genres: { has: genre } } : undefined,
    orderBy: { year: "desc" },
    select: filmFields,
  });
}

/** Fiche /films/[slug] : le film et ses avis, du plus récent au plus ancien.
 *  cache() : generateMetadata et la page partagent une seule requête. */
export const getFilmBySlug = cache(async (slug: string) => {
  return db.film.findUnique({
    where: { slug },
    include: {
      reviews: { orderBy: { createdAt: "desc" } },
    },
  });
});

/** Jusqu'à 3 films qui partagent au moins un genre avec le film donné. */
export async function getSimilar(slug: string) {
  const film = await db.film.findUnique({
    where: { slug },
    select: { genres: true },
  });
  if (!film) return [];

  const candidates = await db.film.findMany({
    where: { slug: { not: slug }, genres: { hasSome: film.genres } },
    select: filmFields,
  });

  // Les plus proches d'abord : le plus de genres en commun, puis par titre.
  return candidates
    .map((f) => ({
      film: f,
      shared: f.genres.filter((g) => film.genres.includes(g)).length,
    }))
    .sort((a, b) => b.shared - a.shared || a.film.title.localeCompare(b.film.title, "fr"))
    .slice(0, 3)
    .map((x) => x.film);
}

/** Films d'un réalisateur (nom = slug du réalisateur, ex. hayao-miyazaki). */
export const getFilmsByDirector = cache(async (nom: string) => {
  const films = await db.film.findMany({
    orderBy: { year: "asc" },
    select: filmFields,
  });
  return films.filter((film) => slugify(film.director) === nom);
});

/** Recherche par titre, sans tenir compte des accents ni des majuscules. */
export async function searchFilms(query: string) {
  const normalizedQuery = slugify(query);
  if (!normalizedQuery) return [];
  const films = await db.film.findMany({
    orderBy: { title: "asc" },
    select: filmFields,
  });
  return films.filter((film) => slugify(film.title).includes(normalizedQuery));
}

/** Un film tiré au hasard (/film-du-jour), ou null si la base est vide. */
export async function getRandomFilm() {
  const count = await db.film.count();
  if (count === 0) return null;
  return db.film.findFirst({
    orderBy: { id: "asc" },
    skip: Math.floor(Math.random() * count),
    select: filmFields,
  });
}