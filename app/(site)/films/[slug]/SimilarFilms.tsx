import { getSimilar } from '@/lib/api';

export async function SimilarFilms({ slug }: { slug: string }) {
  const similar = await getSimilar(slug); // L'await est ICI

  return (
    <ul>
      {similar.map((f) => (
        <li key={f.id}>{f.title}</li>
      ))}
    </ul>
  );
}