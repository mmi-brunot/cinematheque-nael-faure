"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/app/generated/prisma/client";
import { db } from "@/lib/db";
import { FilmSchema, type FilmField } from "@/lib/schemas";
import { requireAdmin } from "@/lib/session";

// S5, exo 3 : les écritures du back-office. Chaque action valide avec Zod
// AVANT d'appeler Prisma.
// S6, niveau 3 : chaque action vérifie d'abord que l'appelant est ADMIN.

export type FilmState = {
  errors?: Partial<Record<FilmField, string[]>>;
  values?: Record<FilmField, string>;
  message?: string;
};

const FIELDS: FilmField[] = [
  "title", "slug", "year", "director", "genres", "duration", "synopsis", "poster",
];

// Les valeurs telles que saisies, pour réafficher le formulaire en cas d'erreur.
function readValues(formData: FormData) {
  return Object.fromEntries(
    FIELDS.map((f) => [f, String(formData.get(f) ?? "")]),
  ) as Record<FilmField, string>;
}

// Prisma lève P2002 quand une contrainte @unique est violée (ici, le slug).
function isUniqueViolation(e: unknown) {
  return e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002";
}

const slugTaken = { slug: ["Ce slug est déjà utilisé par un autre film."] };

function refresh(slug?: string) {
  revalidatePath("/admin/films");
  revalidatePath("/films");
  if (slug) revalidatePath(`/films/${slug}`);
}

export async function createFilm(
  prevState: FilmState,
  formData: FormData,
): Promise<FilmState> {
  await requireAdmin(); // S6, niveau 3 : toujours en premier

  const values = readValues(formData);
  const parsed = FilmSchema.safeParse(values);
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    await db.film.create({ data: parsed.data });
  } catch (e) {
    if (isUniqueViolation(e)) return { errors: slugTaken, values };
    throw e; // erreur imprévue : error.tsx
  }

  refresh(parsed.data.slug);
  redirect("/admin/films"); // hors du try : redirect lance une interruption
}

// Le premier argument est ajouté par bind dans la page d'édition. Il voyage
// par le navigateur : on le valide comme le reste.
export async function updateFilm(
  id: number,
  prevState: FilmState,
  formData: FormData,
): Promise<FilmState> {
  await requireAdmin(); // S6, niveau 3 : toujours en premier

  const values = readValues(formData);
  const filmId = z.number().int().positive().safeParse(id);
  if (!filmId.success) return { message: "Film introuvable.", values };

  const parsed = FilmSchema.safeParse(values);
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors, values };
  }

  try {
    await db.film.update({ where: { id: filmId.data }, data: parsed.data });
  } catch (e) {
    if (isUniqueViolation(e)) return { errors: slugTaken, values };
    // P2025 : aucune ligne avec cet id (film supprimé entre-temps)
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
      return { message: "Ce film n'existe plus.", values };
    }
    throw e;
  }

  refresh(parsed.data.slug);
  redirect("/admin/films");
}

// Appelée directement par le formulaire du bouton Supprimer : l'id arrive
// dans un champ caché, donc il est validé. deleteMany ne lève pas d'erreur
// si l'id n'existe pas (0 ligne supprimée). Les avis partent avec le film
// grâce à onDelete: Cascade.
export async function deleteFilm(formData: FormData): Promise<void> {
  await requireAdmin(); // S6, niveau 3 : toujours en premier

  const id = z.coerce.number().int().positive().safeParse(formData.get("id"));
  if (!id.success) return;

  await db.film.deleteMany({ where: { id: id.data } });
  refresh();
}