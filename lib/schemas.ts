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
