"use client";

import { useSeances } from "@/components/SeanceProvider";

// S5, exo 2 : ce Client Component ne peut pas lire la base (Prisma ne s'importe
// jamais dans un fichier 'use client'). Il reçoit la liste en props, chargée
// par la page serveur. Avant S5, il importait data/films.json.
type FilmTitle = { id: number; title: string };

export function SeanceControls({ films }: { films: FilmTitle[] }) {
  const { filmIds, dispatch } = useSeances();

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Ma liste de séances</h2>
      <ul className="space-y-2">
        {films.map((film) => {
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
