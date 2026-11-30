import { cacheLife } from "next/cache";
import type { Film, Review } from "@/lib/types";

// Appels à l'API des films (séance 3). Les pages importent ces fonctions au lieu
// d'écrire des fetch partout : en S5, on remplacera l'API par une base de
// données sans toucher aux pages.
//
// FILMS_API_URL est une variable serveur (sans préfixe NEXT_PUBLIC_) : elle
// n'est jamais envoyée au navigateur. Voir .env.example.
const API = process.env.FILMS_API_URL;

// Exo 1 : tous les films (GET /films).
// Exo 4 : le catalogue est le même pour tous et change rarement → en cache,
// profil « hours » (une nouvelle fiche apparaît au plus tard dans l'heure).
export async function getFilms(): Promise<Film[]> {
  "use cache";
  cacheLife("hours");
  const res = await fetch(`${API}/films`);
  if (!res.ok) throw new Error(`API films : ${res.status}`); // affiché par error.tsx
  return res.json();
}

// Exo 3 : genre est une simple chaîne, lue dans searchParams HORS du cache,
// puis passée en argument. Elle fait partie de la clé : une entrée par genre.
export async function getFilmsByGenre(genre?: string): Promise<Film[]> {
  "use cache";
  cacheLife("hours");
  const films = await getFilms();
  return genre ? films.filter((f) => f.genres.some((g) => g === genre)) : films;
}

// Exo 2, bonus : une fiche change très rarement → en cache, profil « days ».
// Après la première visite, le titre et l'affiche s'affichent sans attendre l'API.
export async function getFilm(slug: string): Promise<Film | null> {
  "use cache";
  cacheLife("days");
  const res = await fetch(`${API}/films/${slug}`);
  if (res.status === 404) return null; // la page appellera notFound()
  if (!res.ok) throw new Error(`API film : ${res.status}`);
  return res.json();
}

// Exo 4 : les avis changent souvent et l'auteur veut voir le sien tout de
// suite → pas de cache. Ils sont streamés sous <Suspense> (exo 2).
export async function getReviews(slug: string): Promise<Review[]> {
  const res = await fetch(`${API}/films/${slug}/reviews`);
  if (!res.ok) throw new Error(`API avis : ${res.status}`);
  return res.json();
}

export async function getSimilar(slug: string): Promise<Film[]> {
  const res = await fetch(`${API}/films/${slug}/similar`);
  if (!res.ok) throw new Error(`API films similaires : ${res.status}`);
  return res.json();
}
