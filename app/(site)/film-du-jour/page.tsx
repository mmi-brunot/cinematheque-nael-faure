import type { Metadata } from "next";
import { connection } from "next/server";
import { FilmCard } from "@/components/FilmCard";
import { notFound } from "next/navigation";
import { getRandomFilm } from "@/lib/data";

export const metadata: Metadata = { title: "Film du jour" };

// Exo 4, le piège : Math.random() ne lit rien de la requête, donc la page
// est ○ Static. Le tirage a lieu UNE fois, pendant npm run build : tous les
// visiteurs voient le même film, même en rechargeant, jusqu'au prochain build.
// (Math.random() est dans lib/data.ts : la règle ESLint react-hooks/purity
// refuse une fonction impure appelée directement dans le rendu.)
//
// S3 : correction du piège. await connection() indique que la page dépend de
// la requête : elle est rendue à chaque visite (ƒ), donc un nouveau film à
// chaque rechargement. Avec Cache Components, c'est aussi obligatoire :
// Math.random() pendant le prérendu bloque le build. loading.tsx fournit le
// <Suspense> demandé.
export default async function FilmOfTheDayPage() {
  await connection();
  const film = await getRandomFilm();
  if (!film) notFound(); // base vide

  return (
    <section className="max-w-sm space-y-6">
      <h1 className="text-3xl font-bold">Film du jour</h1>
      <FilmCard film={film} />
    </section>
  );
}
