import { notFound } from 'next/navigation';
import { getFilm, getFilms } from '@/lib/films';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const film = getFilm(slug);

  if (!film) {
    return {
      title: 'Film introuvable',
    };
  }

  return {
    title: film.title,
    description: film.synopsis,
  };
}

export function generateStaticParams() {
  const films = getFilms();
  return films.map((film) => ({
    slug: film.slug,
  }));
}

export default async function FilmPage({ params }: Props) {
  const { slug } = await params;


  const film = getFilm(slug);

  if (!film) {
    notFound();
  }

  return (
    <article className="space-y-4 p-6 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold">{film.title}</h1>
      <p className="text-neutral-600 text-lg">
        {film.year} · Réalisé par {film.director}
      </p>
      <p className="leading-relaxed">{film.synopsis}</p>
    </article>
  );
}