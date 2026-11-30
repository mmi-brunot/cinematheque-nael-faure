import type { Genre } from "@/lib/types";

/** Libellés des genres de data/films.json, dans l'ordre d'affichage (exo 3). */
export const GENRES: { id: Genre; label: string }[] = [
  { id: "drame", label: "Drame" },
  { id: "comedie", label: "Comédie" },
  { id: "romance", label: "Romance" },
  { id: "thriller", label: "Thriller" },
  { id: "science-fiction", label: "Science-fiction" },
  { id: "animation", label: "Animation" },
  { id: "fantastique", label: "Fantastique" },
];

/** Le genre s'il existe, sinon undefined (?genre=western → tous les films). */
export function findGenre(value: string | undefined) {
  return GENRES.find((g) => g.id === value);
}
