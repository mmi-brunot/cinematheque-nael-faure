import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/FavoriteButton";
import { getFilm, getReviews, getSimilar } from "@/lib/api";
import { slugify } from "@/lib/slug";

type Props = { params: Promise<{ slug: string }> };

// Titre de l'onglet = nom du film (« … · Cinémathèque » grâce au template).
// Même URL que dans la page : Next.js ne fait qu'une requête getFilm par rendu.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const film = await getFilm(slug);
  if (!film) return { title: "Film introuvable" };
  return { title: film.title, description: film.synopsis };
}

// S3 : la fiche lit l'API à chaque requête. Le generateStaticParams de S2 est
// retiré : il obligerait l'API à tourner pendant npm run build.

export default async function FilmPage({ params }: Props) {
  const { slug } = await params;

  // Exo 2 : trois requêtes d'1 s chacune, l'une après l'autre (cascade).
  // Mesurez, puis parallélisez, puis streamez les avis et les similaires.
  const film = await getFilm(slug);
  if (!film) notFound(); // interrompt le rendu, affiche not-found.tsx
  const reviews = await getReviews(slug); // attend la fin de getFilm
  const similar = await getSimilar(slug); // attend la fin de getReviews

  return (
    <article className="space-y-10">
      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        <Image
          src={film.poster}
          alt={`Affiche de ${film.title}`}
          width={600}
          height={900}
          sizes="(max-width: 768px) 100vw, 300px"
          preload // image principale : la seule chargée en priorité
          className="h-auto w-full rounded"
        />
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{film.title}</h1>
          <p>
            {film.year} ·{" "}
            <Link
              href={`/realisateurs/${slugify(film.director)}`}
              className="underline"
            >
              {film.director}
            </Link>
          </p>
          <p className="opacity-80">
            {film.genres.join(", ")} · {film.duration} min
          </p>
          <p>{film.synopsis}</p>
          <FavoriteButton filmId={film.id} />
          <p>
            <Link href="/films" className="underline">
              ← Retour au catalogue
            </Link>
          </p>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Avis</h2>
        {reviews.length === 0 ? (
          <p>Aucun avis pour l&apos;instant.</p>
        ) : (
          <ul className="space-y-2">
            {reviews.map((r) => (
              <li key={r.id}>
                <b>{r.author}</b> · {r.rating}/5 · {r.comment}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Films similaires</h2>
        <ul className="flex flex-wrap gap-3">
          {similar.map((f) => (
            <li key={f.id}>
              <Link href={`/films/${f.slug}`} className="underline">
                {f.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
