"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getFilm } from "@/lib/api";
import { addLike } from "@/lib/likes";
import { addReview as saveReview } from "@/lib/reviews";
import { reviewSchema } from "@/lib/schemas";

// Une Server Action est une porte publique : n'importe qui peut envoyer une
// requête POST avec n'importe quelles valeurs (exo 3). Tout est vérifié ici.

export type ReviewState = {
  errors?: Partial<Record<"author" | "rating" | "comment", string[]>>;
  values?: { author: string; rating: string; comment: string };
  message?: string; // erreur qui ne concerne aucun champ
  ok?: boolean;
};

// Exos 1 et 2 : avec useActionState, l'action reçoit l'état précédent puis le
// FormData. Le slug est ajouté en premier argument par bind, dans ReviewForm.
export async function addReview(
  slug: string,
  prevState: ReviewState,
  formData: FormData,
): Promise<ReviewState> {
  const raw = {
    author: formData.get("author"),
    rating: formData.get("rating"),
    comment: formData.get("comment"),
  };
  // Valeurs renvoyées telles quelles pour réafficher le formulaire (exo 2)
  const values = {
    author: String(raw.author ?? ""),
    rating: String(raw.rating ?? ""),
    comment: String(raw.comment ?? ""),
  };

  const result = reviewSchema.safeParse(raw);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  // Le slug passe lui aussi par le navigateur : on vérifie que le film existe.
  if (typeof slug !== "string" || !(await getFilm(slug))) {
    return { message: "Film introuvable.", values };
  }

  saveReview({ slug, ...result.data }); // uniquement les données validées
  revalidatePath(`/films/${slug}`); // la fiche à jour revient avec la réponse
  return { ok: true };
}

// Exo 4 (bonus) : une action lente qui échoue une fois sur deux.
// Un échec prévu se RENVOIE (pas de throw, sinon error.tsx s'affiche).
export async function likeFilm(slug: string): Promise<{ ok: boolean }> {
  await new Promise((r) => setTimeout(r, 1000));
  if (Math.random() < 0.5) return { ok: false }; // rien n'est enregistré
  if (typeof slug !== "string" || !(await getFilm(slug))) return { ok: false };

  addLike(slug);
  revalidatePath(`/films/${slug}`);
  return { ok: true };
}
