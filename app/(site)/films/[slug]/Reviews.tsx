import type { Review } from "@/lib/types";

// S5, exo 2 : les avis arrivent avec le film, dans la même requête
// (include dans getFilmBySlug), déjà triés du plus récent au plus ancien.
// Plus besoin d'attendre ici ni de connection() : la page lit déjà la base
// à chaque requête.
export function Reviews({ reviews }: { reviews: Review[] }) {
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
