// Exo 2 : squelette qui a la forme de la fiche (affiche, titre, texte).
// Server Component sans donnée : il s'affiche immédiatement.
export default function FilmLoading() {
  return (
    <div className="grid gap-6 md:grid-cols-[300px_1fr]" aria-busy="true">
      <div className="aspect-[2/3] animate-pulse rounded bg-neutral-200" />
      <div className="space-y-3">
        <div className="h-8 w-2/3 animate-pulse rounded bg-neutral-200" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-neutral-200" />
        <div className="h-4 w-1/4 animate-pulse rounded bg-neutral-200" />
        <div className="h-24 animate-pulse rounded bg-neutral-200" />
      </div>
    </div>
  );
}
