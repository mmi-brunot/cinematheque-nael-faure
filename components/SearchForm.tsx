// Formulaire GET vers /recherche : Server Component, fonctionne sans JavaScript.
export function SearchForm({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <form action="/recherche" method="get" className="flex flex-wrap gap-2">
      <label className="sr-only" htmlFor="film-query">
        Rechercher un film
      </label>
      <input
        id="film-query"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="Titre du film"
        className="min-w-0 flex-1 rounded border px-3 py-2"
      />
      <button type="submit" className="rounded border px-3 py-2">
        Rechercher
      </button>
    </form>
  );
}
