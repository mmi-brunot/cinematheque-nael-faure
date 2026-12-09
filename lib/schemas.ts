import { z } from "zod";

// Exo 2 : la forme attendue d'un avis. Le schéma est la seule défense réelle :
// les attributs HTML (required, min, max, maxLength) se retirent dans les
// DevTools, et la requête peut être rejouée en cURL (exo 3).
export const reviewSchema = z.object({
  author: z
    .string({ error: "Le pseudo est obligatoire." })
    .trim()
    .min(2, { error: "Au moins 2 caractères." })
    .max(30, { error: "30 caractères maximum." }),
  rating: z.coerce // FormData ne contient que du texte : on convertit en nombre
    .number({ error: "La note doit être un nombre." })
    .int({ error: "La note doit être un entier." })
    .min(1, { error: "Note entre 1 et 5." })
    .max(5, { error: "Note entre 1 et 5." }),
  comment: z
    .string({ error: "Le commentaire est obligatoire." })
    .trim()
    .min(10, { error: "Au moins 10 caractères." })
    .max(500, { error: "500 caractères maximum." }),
});

export type ReviewInput = z.infer<typeof reviewSchema>; // le type TypeScript, gratuit

// S5, exo 3 : un seul schéma pour créer ET modifier un film (back-office).
// Tous les champs arrivent du FormData sous forme de texte.
const maxYear = new Date().getFullYear() + 5;

export const FilmSchema = z.object({
  title: z
    .string({ error: "Le titre est obligatoire." })
    .trim()
    .min(1, { error: "Le titre est obligatoire." })
    .max(120, { error: "120 caractères maximum." }),
  slug: z
    .string({ error: "Le slug est obligatoire." })
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
      error: "Minuscules, chiffres et tirets seulement (ex. la-haine).",
    }),
  year: z.coerce
    .number({ error: "L'année doit être un nombre." })
    .int({ error: "L'année doit être un entier." })
    .min(1888, { error: "Le cinéma commence en 1888." })
    .max(maxYear, { error: `Année au plus ${maxYear}.` }),
  director: z
    .string({ error: "Le réalisateur est obligatoire." })
    .trim()
    .min(2, { error: "Au moins 2 caractères." })
    .max(120, { error: "120 caractères maximum." }),
  // « drame, comedie » → ["drame", "comedie"]
  genres: z
    .string({ error: "Indiquez au moins un genre." })
    .transform((text) =>
      text
        .split(",")
        .map((g) => g.trim().toLowerCase())
        .filter(Boolean),
    )
    .pipe(
      z
        .array(z.string())
        .min(1, { error: "Indiquez au moins un genre." })
        .max(5, { error: "5 genres maximum." }),
    ),
  duration: z.coerce
    .number({ error: "La durée doit être un nombre." })
    .int({ error: "La durée doit être un entier." })
    .min(1, { error: "Durée entre 1 et 600 minutes." })
    .max(600, { error: "Durée entre 1 et 600 minutes." }),
  synopsis: z
    .string({ error: "Le synopsis est obligatoire." })
    .trim()
    .min(10, { error: "Au moins 10 caractères." })
    .max(1000, { error: "1000 caractères maximum." }),
  poster: z
    .string({ error: "L'affiche est obligatoire." })
    .trim()
    .regex(/^\/posters\/[a-z0-9-]+\.webp$/, {
      error: "Chemin d'une affiche de public/posters, ex. /posters/la-haine.webp.",
    }),
});

export type FilmInput = z.infer<typeof FilmSchema>;
export type FilmField = keyof FilmInput;
