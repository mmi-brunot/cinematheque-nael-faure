/** Genres utilisés dans data/films.json (identifiants en minuscules, sans accents). */
export type Genre =
  | "comedie"
  | "drame"
  | "romance"
  | "animation"
  | "fantastique"
  | "thriller"
  | "science-fiction";

/** Un film du catalogue. */
export type Film = {
  id: number;
  slug: string;
  title: string;
  year: number;
  director: string;
  /** Identifiants de genres (voir Genre). S5 : la base renvoie String[], d'où string[]. */
  genres: string[];
  /** Durée en minutes. */
  duration: number;
  synopsis: string;
  /** Chemin de l'affiche dans /public (utilisée en S2 avec next/image). */
  poster: string;
};

/** Un avis sur un film, renvoyé par l'API (GET /films/{slug}/reviews). */
export type Review = {
  id: number;
  filmSlug: string;
  author: string;
  /** Note de 1 à 5. */
  rating: number;
  comment: string;
};
