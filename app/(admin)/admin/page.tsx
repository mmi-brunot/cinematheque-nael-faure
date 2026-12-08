import Link from "next/link";
import { Suspense } from "react";
import { getFilms } from "@/lib/data";

// /admin : le dossier (admin) n'apparaît pas dans l'URL.
// La protection par connexion arrivera avec Better Auth.
// S5 : la lecture de la base est sous <Suspense> (exigé par Cache Components).
export default function AdminPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Tableau de bord</h1>
      <Suspense fallback={<p role="status">Chargement des films…</p>}>
        <FilmTable />
      </Suspense>
    </section>
  );
}

async function FilmTable() {
  const films = await getFilms();

  return (
    <>
      <p>{films.length} films au catalogue.</p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 pr-4">Titre</th>
              <th className="py-2 pr-4">Année</th>
              <th className="py-2">Durée</th>
            </tr>
          </thead>
          <tbody>
            {films.map((film) => (
              <tr key={film.id} className="border-b">
                <td className="py-2 pr-4">
                  <Link href={`/films/${film.slug}`} className="underline">
                    {film.title}
                  </Link>
                </td>
                <td className="py-2 pr-4">{film.year}</td>
                <td className="py-2">{film.duration} min</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}