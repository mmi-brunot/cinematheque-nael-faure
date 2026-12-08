import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FavoriteButton } from "@/components/FavoriteButton";
import { getFilmBySlug } from "@/lib/data";
import { slugify } from "@/lib/slug";
import { Likes } from "./Likes";
import { ReviewForm } from "./ReviewForm";
import { Reviews } from "./Reviews";
import { Similar } from "./Similar";

type Props = { params: Promise<{ slug: string }> };

// Titre de l'onglet = nom du film (« … · Cinémathèque » grâce au template).
// getFilmBySlug est enveloppée dans cache() : une seule requête SQL par rendu.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const film = await getFilmBySlug(slug);
  if (!film) return { title: "Film introuvable" };
  return { title: film.title, description: film.synopsis };
}

// S5 : la fiche lit la base à chaque requête (loading.tsx fournit le <Suspense>).
// Pas de generateStaticParams : la base serait interrogée pendant npm run build.

export default async function FilmPage({ params }: Props) {
  const { slug } = await params;

  // S5 : une seule requête ramène le film ET ses avis (include, triés du
  // plus récent au plus ancien, voir lib/data.ts).
  const film = await getFilmBySlug(slug);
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
          {/* S4, exo 4 : « J'aime » optimiste, compteur lu à chaque requête */}
          <Suspense fallback={<p>♥ J&apos;aime</p>}>
            <Likes slug={film.slug} />
          </Suspense>
          <p>
            <Link href="/films" className="underline">
              ← Retour au catalogue
            </Link>
          </p>
        </div>
      </div>

      <section id="avis" className="space-y-3">
        <h2 className="text-2xl font-semibold">Avis</h2>
        {/* S4, exos 1 et 2 : formulaire branché sur une Server Action */}
        <ReviewForm slug={film.slug} />
        <Reviews reviews={film.reviews} />
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Films similaires</h2>
        <Suspense fallback={<p role="status">Recherche de films similaires…</p>}>
          <Similar slug={film.slug} />
        </Suspense>
      </section>
    </article>
  );
}