type Props = { genre?: string; q?: string };

// Exo 3, bonus : recherche par titre en GET (/films?genre=drame&q=haine).
// Aucun JavaScript client : le navigateur envoie le formulaire, le serveur
// relit l'URL. Le champ caché garde le genre sélectionné.
export function FilmFilterForm({ genre, q = "" }: Props) {
  return (
    <form action="/films" method="get" className="flex flex-wrap gap-2">
      {genre && <input type="hidden" name="genre" value={genre} />}
      <label className="sr-only" htmlFor="films-q">
        Rechercher un titre
      </label>
      <input
        id="films-q"
        name="q"
        type="search"
        defaultValue={q}
        placeholder="Titre du film"
        className="min-w-0 flex-1 rounded border px-3 py-2"
      />
      <button type="submit" className="rounded border px-3 py-2">
        Rechercher
      </button>
    </form>
  );
}
