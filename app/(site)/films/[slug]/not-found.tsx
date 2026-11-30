import Link from 'next/link';

export default function FilmNotFound() {
  return (
    <section className="space-y-4 p-8 text-center max-w-md mx-auto my-12">
      <h1 className="text-3xl font-bold">Ce film n'existe pas</h1>
      <p className="text-neutral-600">
        Vérifiez l'adresse ou revenez en arrière pour explorer le catalogue.
      </p>
      <div>
        <Link 
          href="/films" 
          className="inline-block rounded bg-black px-4 py-2 text-white hover:bg-neutral-800 transition-colors"
        >
          Voir tous les films
        </Link>
      </div>
    </section>
  );
}