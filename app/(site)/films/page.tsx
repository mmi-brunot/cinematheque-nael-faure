import { Suspense } from "react";
import { FilteredFilms } from "./FilteredFilms";

export default function FilmsPage({
  searchParams,
}: {
  searchParams: Promise<{ genre?: string | string[]; q?: string | string[] }>;
}) {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Films</h1>
      <Suspense fallback={<p>Chargement du catalogue…</p>}>
        <FilteredFilms searchParams={searchParams} />
      </Suspense>
    </section>
  );
}