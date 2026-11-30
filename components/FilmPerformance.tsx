"use client";

import { useMemo, useState } from "react";
import { generateFakeFilms } from "@/lib/fake-films";

const films = generateFakeFilms(5000);

export function FilmPerformance() {
  const [query, setQuery] = useState("");
  const [useMemoEnabled, setUseMemoEnabled] = useState(false);

  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Mesure du filtrage</h1>
      <label className="flex flex-col gap-1">
        <span>Filtrer par titre</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="rounded border px-3 py-2"
        />
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={useMemoEnabled}
          onChange={(event) => setUseMemoEnabled(event.target.checked)}
        />
        Utiliser useMemo
      </label>
      {useMemoEnabled ? (
        <MemoizedFilmResults query={query} />
      ) : (
        <PlainFilmResults query={query} />
      )}
    </section>
  );
}

function MemoizedFilmResults({ query }: { query: string }) {
  const visibleFilms = useMemo(
    () => filterAndSortFilms(films, query),
    [query],
  );
  return <FilmResults films={visibleFilms} />;
}

function PlainFilmResults({ query }: { query: string }) {
  const visibleFilms = filterAndSortFilms(films, query);
  return <FilmResults films={visibleFilms} />;
}

function FilmResults({
  films: visibleFilms,
}: {
  films: ReturnType<typeof generateFakeFilms>;
}) {
  return (
    <>
      <p>{visibleFilms.length} résultat(s)</p>
      <ul className="max-h-96 space-y-1 overflow-auto">
        {visibleFilms.slice(0, 100).map((film) => (
          <li key={film.id}>
            {film.title} ({film.year})
          </li>
        ))}
      </ul>
    </>
  );
}

function filterAndSortFilms(
  filmsToSearch: ReturnType<typeof generateFakeFilms>,
  query: string,
) {
  const normalizedQuery = query.trim().toLocaleLowerCase("fr");

  return filmsToSearch
    .filter((film) =>
      film.title.toLocaleLowerCase("fr").includes(normalizedQuery),
    )
    .sort((a, b) => a.title.localeCompare(b.title, "fr"));
}
