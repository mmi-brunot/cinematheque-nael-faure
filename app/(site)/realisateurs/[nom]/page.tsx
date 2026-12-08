import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FilmGrid } from "@/components/FilmGrid";
import { getFilmsByDirector } from "@/lib/data";

type Props = { params: Promise<{ nom: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { nom } = await params;
  const films = await getFilmsByDirector(nom);
  return { title: films[0]?.director };
}

// Exo 4 : segment dynamique SANS generateStaticParams → ƒ Dynamic.
// Next.js ne connaît pas les valeurs de [nom] au build : chaque page est
// rendue à la demande. S5 : les films viennent de la base.
export default async function DirectorPage({ params }: Props) {
  const { nom } = await params;
  const films = await getFilmsByDirector(nom);
  if (films.length === 0) notFound(); // app/not-found.tsx, dans le layout (site)

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">{films[0].director}</h1>
      <p>
        {films.length} film{films.length > 1 ? "s" : ""} au catalogue
      </p>
      <FilmGrid films={films} />
    </section>
  );
}