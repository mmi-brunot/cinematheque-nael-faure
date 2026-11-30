import type { Metadata } from "next";
import { FilmGrid } from "@/components/FilmGrid";
import { SearchForm } from "@/components/SearchForm";
import { getFilms } from "@/lib/films";

export const metadata: Metadata = { title: "Films" };

// Page statique (○) : elle lit le JSON mais rien de la requête.
// La recherche est envoyée à /recherche, qui lit searchParams (exo 4).
export default function FilmsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Films</h1>
      <SearchForm />
      <FilmGrid films={getFilms()} />
    </section>
  );
}
