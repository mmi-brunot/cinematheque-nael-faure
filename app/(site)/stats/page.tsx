import type { Metadata } from "next";
import { Suspense } from "react";
import { getFilmsWithReviewCount } from "@/lib/data";

export const metadata: Metadata = { title: "Statistiques" };

// S5, exo 4 : la version fournie faisait 1 + N requêtes (findMany, puis un
// db.review.count par film dans un Promise.all) : 13 requêtes pour 12 films.
// Ici, une seule : _count demande à la base de compter dans la même requête.
export default function StatsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Statistiques</h1>
      <Suspense fallback={<p role="status">Calcul des statistiques…</p>}>
        <StatsTable />
      </Suspense>
    </section>
  );
}

async function StatsTable() {
  const films = await getFilmsWithReviewCount();

  return (
    <table className="w-full text-left">
      <thead>
        <tr>
          <th className="py-2">Film</th>
          <th className="py-2">Avis</th>
        </tr>
      </thead>
      <tbody>
        {films.map((film) => (
          <tr key={film.id} className="border-t">
            <td className="py-2">{film.title}</td>
            <td className="py-2">{film._count.reviews}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
