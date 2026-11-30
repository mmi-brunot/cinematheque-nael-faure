import type { Metadata } from "next";
import { Suspense } from "react";
import { FilmFilterForm } from "@/components/FilmFilterForm";
import { FilmList } from "@/components/FilmList";
import { GenreFilter } from "@/components/GenreFilter";
import { findGenre } from "@/lib/genres";

export const metadata: Metadata = { title: "Films" };

type SearchParams = Promise<{ genre?: string | string[]; q?: string | string[] }>;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

// Coquille statique (◐) : le titre de la page part tout de suite. Ce qui lit
// l'URL ou l'API est sous <Suspense>, sinon Next.js bloque le prérendu
// (l'erreur de l'exo 1, étape 4).
export default function FilmsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Films</h1>
      <Suspense fallback={<p role="status">Chargement des films…</p>}>
        <Catalogue searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

// Exo 3 : searchParams est lu ici, hors de toute fonction en cache.
async function Catalogue({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const asked = first(params.genre);
  const genre = findGenre(asked); // undefined si inconnu (?genre=western)
  const q = first(params.q)?.trim() ?? "";

  return (
    <>
      <GenreFilter selected={genre?.id} q={q} />
      <FilmFilterForm genre={genre?.id} q={q} />
      {asked && !genre && (
        <p role="status">
          Genre inconnu : « {asked} ». Voici tous les films.
        </p>
      )}
      {/* key : un nouveau fallback à chaque changement de filtre */}
      <Suspense
        key={`${genre?.id}-${q}`}
        fallback={<p role="status">Chargement des films…</p>}
      >
        <FilmList genre={genre?.id} q={q} />
      </Suspense>
    </>
  );
}
