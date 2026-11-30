import type { Film, Review } from "@/lib/types";

// Appels à l'API des films (séance 3). Les pages importent ces fonctions au lieu
// d'écrire des fetch partout : en S5, on remplacera l'API par une base de
// données sans toucher aux pages.
//
// FILMS_API_URL est une variable serveur (sans préfixe NEXT_PUBLIC_) : elle
// n'est jamais envoyée au navigateur. Voir .env.example.
const API = process.env.FILMS_API_URL;

// Exo 1 : écrivez ici getFilms(), qui renvoie tous les films (GET /films).

export async function getFilms(): Promise<Film[]>{
  const res= await fetch(`${API}/films`)
  if (!res.ok) throw new Error(`API films : ${res.status}`);
  return res.json();
}

export async function getFilm(slug: string): Promise<Film | null> {
  const res = await fetch(`${API}/films/${slug}`);
  if (res.status === 404) return null; // la page appellera notFound()
  if (!res.ok) throw new Error(`API film : ${res.status}`); // affiché par error.tsx
  return res.json();
}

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
