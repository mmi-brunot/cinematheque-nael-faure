"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { addLike } from "@/lib/likes";
import { reviewSchema } from "@/lib/schemas";
import { getSession } from "@/lib/session";

// Une Server Action est une porte publique : n'importe qui peut envoyer une
// requête POST avec n'importe quelles valeurs (exo 3). Tout est vérifié ici.

// S6 : plus de champ author, l'auteur vient de la session
export type ReviewState = {
  errors?: Partial<Record<"rating" | "comment", string[]>>;
  values?: { rating: string; comment: string };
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
  // S6, niveau 3 : la session est vérifiée en premier
  const session = await getSession();
  if (!session) return { message: "Connectez-vous pour publier un avis." };

  const raw = {
    rating: formData.get("rating"),
    comment: formData.get("comment"),
  };
  // Valeurs renvoyées telles quelles pour réafficher le formulaire (exo 2)
  const values = {
    rating: String(raw.rating ?? ""),
    comment: String(raw.comment ?? ""),
  };

  const result = reviewSchema.safeParse(raw);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  // Le slug passe lui aussi par le navigateur : on vérifie que le film existe,
  // et on récupère son id, nécessaire pour relier l'avis (clé étrangère).
  const film =
    typeof slug === "string"
      ? await db.film.findUnique({ where: { slug }, select: { id: true } })
      : null;
  if (!film) return { message: "Film introuvable.", values };

  // S6 : l'auteur vient de la session, jamais du formulaire
  await db.review.create({
    data: { ...result.data, filmId: film.id, userId: session.user.id },
  });
  revalidatePath(`/films/${slug}`); // la fiche à jour revient avec la réponse
  return { ok: true };
}

// Exo 4 (bonus) : une action lente qui échoue une fois sur deux.
// Un échec prévu se RENVOIE (pas de throw, sinon error.tsx s'affiche).
export async function likeFilm(slug: string): Promise<{ ok: boolean }> {
  await new Promise((r) => setTimeout(r, 1000));
  if (Math.random() < 0.5) return { ok: false }; // rien n'est enregistré
  const exists =
    typeof slug === "string" &&
    (await db.film.count({ where: { slug } })) > 0;
  if (!exists) return { ok: false };

  addLike(slug);
  revalidatePath(`/films/${slug}`);
  return { ok: true };
}

// S5 (notion 2.3) : suppression d'un avis.
// ATTENTION : cette action N'EST PAS SÛRE. Une Server Action est une URL
// publique : n'importe qui peut l'appeler avec n'importe quel identifiant,
// même sans passer par un bouton. Il n'y a pas encore de comptes : c'est
// l'objet de l'exo 2 de S6 (seul l'auteur pourra supprimer son avis).
export async function deleteReview(reviewId: number): Promise<void> {
  await db.review.delete({ where: { id: reviewId } }); // erreur si l'id n'existe pas
  revalidatePath("/films/[slug]", "page");
}