import Link from "next/link";

// 404 globale : URL qui ne correspond à aucune route (ex. /nimporte-quoi),
// affichée sans header puisqu'elle n'est dans aucun groupe.
// Elle sert aussi pour un notFound() appelé sous (site) sans not-found.tsx
// plus proche (ex. /realisateurs/personne) : elle s'affiche alors dans le
// layout (site), avec le header. D'où un <div> et pas un <main>.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl space-y-4 px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">Page introuvable</h1>
      <p>Cette adresse ne correspond à aucune page de la Cinémathèque.</p>
      <Link href="/" className="underline">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
