import type { Metadata } from "next";
import { Suspense } from "react";
import { FilmForm } from "@/components/admin/FilmForm";
import { requireAdminPage } from "@/lib/session";
import { createFilm } from "../actions";

export const metadata: Metadata = { title: "Nouveau film" };

export default function NewFilmPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Nouveau film</h1>
      <Suspense fallback={<p role="status">Chargement…</p>}>
        <NewForm />
      </Suspense>
    </section>
  );
}

// S6, niveau 2 : la session lit la requête → sous <Suspense>
async function NewForm() {
  await requireAdminPage();
  return <FilmForm action={createFilm} submitLabel="Créer le film" />;
}