import type { Metadata } from "next";
import { FilmGrid } from "@/components/FilmGrid";
import { SearchForm } from "@/components/SearchForm";
import { searchFilms } from "@/lib/data";

export const metadata: Metadata = { title: "Recherche" };

type Props = { searchParams: Promise<{ q?: string | string[] }> };

// Exo 4 : lit searchParams → ƒ Dynamic (la réponse dépend de chaque requête).
// Formulaire GET : fonctionne sans JavaScript, /recherche?q=chihiro.
export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
  const results = await searchFilms(query);

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Recherche</h1>
      <SearchForm defaultValue={query} />
      {query === "" ? (
        <p>Tapez un titre pour lancer la recherche.</p>
      ) : (
        <>
          <p role="status">
            {results.length} résultat{results.length > 1 ? "s" : ""} pour «{" "}
            {query} »
          </p>
          <FilmGrid films={results} />
        </>
      )}
    </section>
  );
}
