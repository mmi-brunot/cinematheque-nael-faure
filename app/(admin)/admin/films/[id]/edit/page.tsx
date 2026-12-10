import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FilmForm } from "@/components/admin/FilmForm";
import { getFilmById } from "@/lib/data";
import { requireAdminPage } from "@/lib/session";
import { updateFilm } from "../../actions";

export const metadata: Metadata = { title: "Modifier un film" };

type Props = { params: Promise<{ id: string }> };

// S5, exo 3 : le même formulaire, prérempli. params et la base sont des
// données de la requête : sous <Suspense> (Cache Components).
export default function EditFilmPage({ params }: Props) {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Modifier un film</h1>
      <Suspense fallback={<p role="status">Chargement…</p>}>
        <EditForm params={params} />
      </Suspense>
    </section>
  );
}

async function EditForm({ params }: Props) {
  // S6, niveau 2 : vérifier le rôle AVANT de lire les données
  await requireAdminPage();

  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const film = await getFilmById(id);
  if (!film) notFound();

  return (
    <FilmForm
      action={updateFilm.bind(null, film.id)}
      submitLabel="Enregistrer"
      initial={{
        title: film.title,
        slug: film.slug,
        year: String(film.year),
        director: film.director,
        genres: film.genres.join(", "),
        duration: String(film.duration),
        synopsis: film.synopsis,
        poster: film.poster,
      }}
    />
  );
}