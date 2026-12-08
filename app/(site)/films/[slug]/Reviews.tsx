import { connection } from "next/server";
import { getReviews } from "@/lib/reviews";

// S4 : les avis viennent de lib/reviews.ts (mémoire du serveur), plus de l'API.
// Une lecture synchrone en mémoire serait calculée au build et figée dans la
// coquille statique : connection() force le rendu à chaque requête.
// Le composant reste sous <Suspense> dans la page.
export async function Reviews({ slug }: { slug: string }) {
  await connection(); // rendu à la requête, jamais au build
  const reviews = getReviews(slug);

  if (reviews.length === 0) return <p>Aucun avis pour l&apos;instant.</p>;

  return (
    <ul className="space-y-2">
      {reviews.map((r) => (
        <li key={r.id}>
          <b>{r.author}</b> · {r.rating}/5 · {r.comment}
        </li>
      ))}
    </ul>
  );
}
