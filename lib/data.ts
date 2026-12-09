import "server-only"; // erreur de build si un Client Component l'importe
import { db } from "@/lib/db";
import { slugify } from "@/lib/slug";

// Exo 2 : toutes les lectures de la base, au même endroit. Les pages appellent
// ces fonctions ; le jour où une requête change, on la corrige ici seulement.
// Aucune n'est en cache : le composant qui les attend doit être sous <Suspense>.

/** Films, du plus récent au plus ancien, filtrés par genre si besoin. */
export async function getFilms(genre?: string) {
  return db.film.findMany({
    where: genre ? { genres: { has: genre } } : undefined, // has : la liste contient
    orderBy: { year: "desc" },
  });
}

/** Une fiche et ses avis, du plus récent au plus ancien. null si le slug est inconnu. */
export async function getFilmBySlug(slug: string) {
  return db.film.findUnique({
    where: { slug }, // findUnique : uniquement sur un champ @unique ou @id
    include: { reviews: { orderBy: { createdAt: "desc" } } },
  });
}

/** Jusqu'à 3 films qui partagent au moins un genre (remplace l'API de S3). */
export async function getSimilar(film: { id: number; genres: string[] }) {
  return db.film.findMany({
    where: { id: { not: film.id }, genres: { hasSome: film.genres } },
    orderBy: { title: "asc" },
    take: 3,
  });
}

/** Recherche par titre, sans tenir compte de la casse. */
export async function searchFilms(query: string) {
  if (!query) return [];
  return db.film.findMany({
    where: { title: { contains: query, mode: "insensitive" } },
    orderBy: { title: "asc" },
  });
}

/** Films d'un réalisateur, à partir du slug de son nom (/realisateurs/[nom]). */
export async function getFilmsByDirector(nom: string) {
  // Le nom n'est pas stocké sous forme de slug : on compare côté serveur.
  // 12 films, une requête : acceptable. Avec une grande base, on ajouterait
  // une colonne directorSlug indexée.
  const films = await db.film.findMany({ orderBy: { year: "desc" } });
  return films.filter((film) => slugify(film.director) === nom);
}

/** Un film tiré au hasard (/film-du-jour) : on compte, puis on saute n lignes. */
export async function getRandomFilm() {
  const count = await db.film.count();
  if (count === 0) return null;
  return db.film.findFirst({
    skip: Math.floor(Math.random() * count),
    orderBy: { id: "asc" },
  });
}

/** Le strict nécessaire pour la liste de séances (Client Component). */
export async function getFilmTitles() {
  return db.film.findMany({
    select: { id: true, title: true }, // select : moins de données envoyées
    orderBy: { title: "asc" },
  });
}

/** Exos 3 et 4 : chaque film avec son nombre d'avis, en UNE requête (_count). */
export async function getFilmsWithReviewCount() {
  return db.film.findMany({
    orderBy: { title: "asc" },
    select: {
      id: true,
      slug: true,
      title: true,
      year: true,
      director: true,
      _count: { select: { reviews: true } }, // => film._count.reviews
    },
  });
}

/** Exo 3 : un film par son id (page d'édition du back-office). */
export async function getFilmById(id: number) {
  return db.film.findUnique({ where: { id } });
}
