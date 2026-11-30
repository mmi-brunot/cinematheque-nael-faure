import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-4xl font-bold tracking-tight">Cinémathèque</h1>
      <p className="text-lg opacity-80">
        Le catalogue de films du BUT MMI : une fiche par film, un film du jour
        et votre liste de séances.
      </p>
      <Link href="/films" className="inline-block rounded border px-4 py-2">
        Parcourir le catalogue
      </Link>
    </section>
  );
}
