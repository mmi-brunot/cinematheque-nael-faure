import Link from "next/link";
import { getSimilar } from "@/lib/api";

// Exo 2 : même principe que Reviews, streamé dans son propre <Suspense>.
export async function Similar({ slug }: { slug: string }) {
  const similar = await getSimilar(slug);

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
