"use client";

import { useFavorites } from "@/components/FavoritesProvider";

export function FavoriteButton({ filmId }: { filmId: number }) {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const favorite = favoriteIds.includes(filmId);

  return (
    <button
      type="button"
      aria-pressed={favorite}
      onClick={() => toggleFavorite(filmId)}
      className="rounded border px-3 py-1"
    >
      {favorite ? "★ Favori" : "☆ Ajouter aux favoris"}
    </button>
  );
}
