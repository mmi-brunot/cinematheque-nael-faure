/** Genres utilisés dans data/films.json (identifiants en minuscules, sans accents). */
export type Genre =
  | "comedie"
  | "drame"
  | "romance"
  | "animation"
  | "fantastique"
  | "thriller"
  | "science-fiction";

/** Un film du catalogue. S5 : l'id est généré par la base (cuid), c'est un texte. */
export type Film = {
  id: string;
  slug: string;
  title: string;
  year: number;
  director: string;
  genres: string[]; // S5 : String[] en base
  /** Durée en minutes. */
  duration: number;
  synopsis: string;
  /** Chemin de l'affiche dans /public (utilisée en S2 avec next/image). */
  poster: string;
};

/** Un avis sur un film (S5 : table Review, reliée à Film par filmId). */
export type Review = {
  id: string;
  filmId: string;
  author: string;
  /** Note de 1 à 5. */
  rating: number;
  comment: string;
  createdAt: Date;
};
