import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FavoriteButton } from "@/components/FavoriteButton";
import { getFilm, getFilms } from "@/lib/films";
import { slugify } from "@/lib/slug";

type Props = { params: Promise<{ slug: string }> };

// Exo 3 : titre de l'onglet = nom du film (« … · Cinémathèque » grâce au template)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const film = getFilm(slug);
  if (!film) return { title: "Film introuvable" };
  return { title: film.title, description: film.synopsis };
}

// Exo 3 : les douze fiches sont produites au build (●)
export function generateStaticParams() {
  return getFilms().map((film) => ({ slug: film.slug }));
}

// Variante discutée à l'exo 2 : 404 sans exécuter la page, mais avec la
// page introuvable globale (sans header). Le corrigé garde la valeur par défaut.
// export const dynamicParams = false;

export default async function FilmPage({ params }: Props) {
  const { slug } = await params; // params est une promesse (Next.js 15+)

  // Exo 2, à décommenter pour la démo (et à retirer avant le build de l'exo 3) :
  // await new Promise((r) => setTimeout(r, 2000));                   // étape 1
  // if (slug === "inception") throw new Error("Bobine cassée");      // étape 3

  const film = getFilm(slug);
  if (!film) notFound(); // interrompt le rendu, affiche not-found.tsx

  return (
    <article className="grid gap-6 md:grid-cols-[300px_1fr]">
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
    </article>
  );
}
