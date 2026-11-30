import Image from "next/image";
import Link from "next/link";
import type { Film } from "@/lib/types";
import { FavoriteButton } from "@/components/FavoriteButton";
import { SynopsisToggle } from "@/components/SynopsisToggle";

export function FilmCard({ film }: { film: Film }) {
  return (
    <article className="space-y-3 rounded-lg border p-4">
      {/* Exo 1 : seuls l'affiche et le titre sont dans le lien.
          Les boutons restent en dehors : pas de <button> dans un <a>. */}
      <Link href={`/films/${film.slug}`} className="block space-y-3">
        {/* Exo 3 : next/image, chargement différé par défaut (pas de preload dans une grille) */}
        <Image
          src={film.poster}
          alt={`Affiche de ${film.title}`}
          width={600}
          height={900}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="h-auto w-full rounded"
        />
        <h2 className="text-xl font-semibold hover:underline">{film.title}</h2>
      </Link>
      <p>
        {film.year} · {film.director}
      </p>
      <p>
        {film.genres.join(", ")} · {film.duration} min
      </p>
      <SynopsisToggle synopsis={film.synopsis} />
      <FavoriteButton filmId={film.id} />
    </article>
  );
}
