"use client";

import films from "@/data/films.json";
import type { Film } from "@/lib/types";
import { useSeances } from "@/components/SeanceProvider";

const catalogue = films as Film[];

export function SeanceControls() {
  const { filmIds, dispatch } = useSeances();

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Ma liste de séances</h2>
      <ul className="space-y-2">
        {catalogue.map((film) => {
          const selected = filmIds.includes(film.id);

          return (
            <li key={film.id} className="flex items-center gap-3">
              <span>{film.title}</span>
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: selected ? "remove" : "add",
                    filmId: film.id,
                  })
                }
                className="rounded border px-3 py-1"
              >
                {selected ? "Retirer" : "Ajouter"}
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => dispatch({ type: "clear" })}
        disabled={filmIds.length === 0}
        className="rounded border px-3 py-1 disabled:opacity-50"
      >
        Tout vider
      </button>
    </section>
  );
}
