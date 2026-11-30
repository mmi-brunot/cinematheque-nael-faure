// S3 : loading.tsx = un <Suspense> autour de la page. Avec Cache Components,
// une page qui lit params, searchParams ou connection() doit être sous un
// <Suspense>, sinon Next.js bloque le rendu (erreur au build).
export default function Loading() {
  return <p role="status">Chargement…</p>;
}
