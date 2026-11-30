import { getReviews } from "@/lib/api";

// Exo 2 : le composant attend LUI-MÊME ses données. Placé sous <Suspense>,
// il est streamé : la fiche s'affiche sans attendre les avis.
export async function Reviews({ slug }: { slug: string }) {
  const reviews = await getReviews(slug);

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
