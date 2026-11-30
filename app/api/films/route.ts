// Route d'API utilisée seulement par components/FilmsClient.tsx (exo 1).
// Le navigateur ne connaît pas FILMS_API_URL : pour charger les films depuis
// un Client Component, il faut une route en plus, qui relaie l'API.
// Une fois la liste passée en Server Component, ce fichier peut être supprimé.
export async function GET() {
  const res = await fetch(`${process.env.FILMS_API_URL}/films`);
  if (!res.ok) {
    return Response.json({ error: `API films : ${res.status}` }, { status: 502 });
  }
  return Response.json(await res.json());
}
