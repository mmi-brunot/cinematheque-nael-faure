import { getReviews } from '@/lib/api';

export async function Reviews({ slug }: { slug: string }) {
  const reviews = await getReviews(slug); // L'await est ICI, pas dans la page

  if (reviews.length === 0) return <p>Aucun avis pour l'instant.</p>;

  return (
    <ul>
      {reviews.map((r) => (
        <li key={r.id}>
          <strong>{r.author}</strong> · {r.rating}/5 · {r.comment}
        </li>
      ))}
    </ul>
  );
}