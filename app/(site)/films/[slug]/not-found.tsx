import Link from "next/link";

// Exo 1 : 404 propre à la fiche, affichée par notFound(), avec le header du site.
export default function FilmNotFound() {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-2xl font-bold">
        Ce film n&apos;est pas (encore) au programme
      </h1>
      <p>Vérifiez l&apos;adresse, ou parcourez le catalogue.</p>
      <Link href="/films" className="underline">
        Voir tous les films
      </Link>
    </section>
  );
}
