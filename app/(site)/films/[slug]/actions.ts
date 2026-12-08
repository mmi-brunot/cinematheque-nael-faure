"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { addLike } from "@/lib/likes";
import { reviewSchema } from "@/lib/schemas";

// Une Server Action est une porte publique : n'importe qui peut envoyer une
// requête POST avec n'importe quelles valeurs (exo 3). Tout est vérifié ici.

export type ReviewState = {
  errors?: Partial<Record<"author" | "rating" | "comment", string[]>>;
  values?: { author: string; rating: string; comment: string };
  message?: string; // erreur qui ne concerne aucun champ
  ok?: boolean;
};

// Avec useActionState, l'action reçoit l'état précédent puis le FormData.
// Le slug est ajouté en premier argument par bind, dans ReviewForm.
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
  const values = {
    author: String(raw.author ?? ""),
    rating: String(raw.rating ?? ""),
    comment: String(raw.comment ?? ""),
  };

  const result = reviewSchema.safeParse(raw);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  // Le slug passe par le navigateur : on vérifie que le film existe en base.
  if (typeof slug !== "string") {
    return { message: "Film introuvable.", values };
  }
  const film = await db.film.findUnique({
    where: { slug },
    select: { id: true },
  });
  if (!film) {
    return { message: "Film introuvable.", values };
  }

  // S4 : saveReview(…) dans un tableau en mémoire. S5 : la base.
  await db.review.create({
    data: { ...result.data, filmId: film.id }, // uniquement les données validées
  });

  revalidatePath(`/films/${slug}`);
  return { ok: true };
}

// Exo 4 de S4 (bonus) : une action lente qui échoue une fois sur deux.
export async function likeFilm(slug: string): Promise<{ ok: boolean }> {
  await new Promise((r) => setTimeout(r, 1000));
  if (Math.random() < 0.5) return { ok: false };
  if (typeof slug !== "string") return { ok: false };
  const film = await db.film.findUnique({ where: { slug }, select: { id: true } });
  if (!film) return { ok: false };

  addLike(slug);
  revalidatePath(`/films/${slug}`);
  return { ok: true };
}