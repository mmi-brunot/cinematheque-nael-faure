type ReviewItem = { id: number; author: string; rating: number; comment: string };

// S5 : les avis arrivent avec le film (include dans getFilmBySlug, lib/data.ts),
// déjà triés du plus récent au plus ancien. Plus de requête ici.
export function Reviews({ reviews }: { reviews: ReviewItem[] }) {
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