/** Genres utilisés dans data/films.json (identifiants en minuscules, sans accents). */
export type Genre =
  | "comedie"
  | "drame"
  | "romance"
  | "animation"
  | "fantastique"
  | "thriller"
  | "science-fiction";

/** Un film du catalogue. S5 : l'id est numéroté par la base (autoincrement). */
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

/** Un avis sur un film (S5 : table Review, reliée à Film par filmId). */
export type Review = {
  id: number;
  filmId: number;
  author: string;
  /** Note de 1 à 5. */
  rating: number;
  comment: string;
  createdAt: Date;
};
