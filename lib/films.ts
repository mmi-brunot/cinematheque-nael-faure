import films from "@/data/films.json";
import type { Film } from "./types";

const catalogue = films as Film[];

/** Tous les films du catalogue (utilisé sur la page /films). */
export function getFilms(): Film[] {
  return catalogue;
}

/** Un seul film cherché par son slug (utilisé sur la page /films/[slug]). */
export function getFilm(slug: string): Film | undefined {
  return catalogue.find((f) => f.slug === slug);
}