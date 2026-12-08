import Link from "next/link";
import { getSimilar } from "@/lib/data";

// S5 : les films similaires viennent de la base (genres en commun), plus de
// l'API de S3. Toujours streamés dans leur propre <Suspense>.
export async function Similar({ film }: { film: { id: string; genres: string[] } }) {
  const similar = await getSimilar(film);

  if (similar.length === 0) return <p>Aucun film similaire.</p>;

  return (
    <ul className="flex flex-wrap gap-3">
      {similar.map((f) => (
        <li key={f.id}>
          <Link href={`/films/${f.slug}`} className="underline">
            {f.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
