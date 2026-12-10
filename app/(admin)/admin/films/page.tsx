import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DeleteFilmButton } from "@/components/admin/DeleteFilmButton";
import { getFilmsWithReviewCount } from "@/lib/data";
import { requireAdminPage } from "@/lib/session";

export const metadata: Metadata = { title: "Films" };

// S5, exo 3 : le tableau du back-office. Le nombre d'avis est compté par la
// base dans la même requête (_count), pas avec une requête par film.
export default function AdminFilmsPage() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Films</h1>
        <Link href="/admin/films/new" className="rounded border px-4 py-2">
          + Nouveau film
        </Link>
      </div>
      <Suspense fallback={<p role="status">Chargement…</p>}>
        <FilmsTable />
      </Suspense>
    </section>
  );
}

async function FilmsTable() {
  // S6, niveau 2 : vérifier le rôle AVANT de lire les données
  await requireAdminPage();
  const films = await getFilmsWithReviewCount();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2 pr-4">Titre</th>
            <th className="py-2 pr-4">Année</th>
            <th className="py-2 pr-4">Réalisateur</th>
            <th className="py-2 pr-4">Avis</th>
            <th className="py-2">Actions</th>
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
              <td className="py-2 pr-4">{film.director}</td>
              <td className="py-2 pr-4">{film._count.reviews}</td>
              <td className="flex gap-4 py-2">
                <Link href={`/admin/films/${film.id}/edit`} className="underline">
                  Modifier
                </Link>
                <DeleteFilmButton id={film.id} title={film.title} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}