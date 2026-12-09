import type { Metadata } from "next";
import { FilmForm } from "@/components/admin/FilmForm";
import { createFilm } from "../actions";

export const metadata: Metadata = { title: "Nouveau film" };

export default function NewFilmPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Nouveau film</h1>
      <FilmForm action={createFilm} submitLabel="Créer le film" />
    </section>
  );
}
