import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/FavoriteButton";
import { getFilm } from "@/lib/api";
import { slugify } from "@/lib/slug";
import { Reviews } from "./Reviews";
import { SimilarFilms } from "./SimilarFilms";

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

  const film = await getFilm(slug);
  if (!film) notFound(); // interrompt le rendu, affiche not-found.tsx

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
        <Suspense fallback={<p>Chargement des avis…</p>}>
          <Reviews slug={slug} />
        </Suspense>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Films similaires</h2>
        <Suspense fallback={<p>Chargement des films similaires…</p>}>
          <SimilarFilms slug={slug} />
        </Suspense>
      </section>
    </article>
  );
}