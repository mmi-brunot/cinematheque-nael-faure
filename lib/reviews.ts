import initialReviews from "@/data/reviews.json";
import type { Review } from "@/lib/types";

// Séance 4 : les avis sont stockés dans un tableau, dans la mémoire du serveur.
// Ils disparaissent à chaque redémarrage de npm run dev : c'est voulu.
// La base de données arrive en S5 ; seules ces fonctions changeront alors.
//
// Le tableau est rangé sur globalThis pour survivre au rechargement à chaud
// (chaque sauvegarde d'un fichier réexécute les modules en développement).
const store = globalThis as unknown as { reviews?: Review[] };
store.reviews ??= [...(initialReviews as Review[])];

/** Les avis d'un film, du plus récent au plus ancien. */
export function getReviews(slug: string): Review[] {
  return store
    .reviews!.filter((r) => r.filmSlug === slug)
    .sort((a, b) => b.id - a.id);
}

/** Enregistre un avis et le renvoie. Aucune vérification ici : c'est le
 *  rôle de la Server Action, avant d'appeler cette fonction (exo 2). */
export function addReview(input: {
  slug: string;
  author: string;
  rating: number;
  comment: string;
}): Review {
  const reviews = store.reviews!;
  const review: Review = {
    id: Math.max(0, ...reviews.map((r) => r.id)) + 1,
    filmSlug: input.slug,
    author: input.author,
    rating: input.rating,
    comment: input.comment,
  };
  reviews.push(review);
  return review;
}
