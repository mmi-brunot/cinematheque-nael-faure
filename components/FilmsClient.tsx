// Exo 1 : la liste des films chargée dans le navigateur, « à l'ancienne ».
// Le HTML envoyé par le serveur ne contient que « Chargement… » : affichez le
// code source de /films (Ctrl + U) et cherchez un titre de film.
// À réécrire en Server Component async avec getFilms() de lib/api.ts.
// import { useEffect, useState } from "react";
import { FilmGrid } from "@/components/FilmGrid";
import type { Film } from "@/lib/types";
import { getFilms } from '@/lib/api';

// export function FilmsClient() {
//   const [films, setFilms] = useState<Film[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     fetch("/api/films") // une route en plus, juste pour ça : app/api/films/route.ts
//       .then((res) => {
//         if (!res.ok) throw new Error(`Erreur ${res.status}`);
//         return res.json();
//       })
//       .then((data: Film[]) => setFilms(data))
//       .catch((e: Error) => setError(e.message))
//       .finally(() => setLoading(false));
//   }, []);

//   if (loading) return <p role="status">Chargement…</p>;
//   if (error) return <p role="alert">Impossible de charger les films ({error}).</p>;
//   return <FilmGrid films={films} />;
// }

export async function FilmList() {
  const films = await getFilms(); // le HTML attend les données

  return (
    <ul>
      {films.map((f) => <li key={f.id}>{f.title}</li>)}
    </ul>
  );
}
