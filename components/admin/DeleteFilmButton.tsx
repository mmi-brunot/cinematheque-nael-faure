"use client";

import { deleteFilm } from "@/app/(admin)/admin/films/actions";

// S5, exo 3 : la confirmation se fait côté client avec confirm() ;
// la suppression, côté serveur. L'id voyage dans un champ caché, que l'action
// relit et valide comme n'importe quelle saisie.
export function DeleteFilmButton({ id, title }: { id: number; title: string }) {
  return (
    <form
      action={deleteFilm}
      onSubmit={(e) => {
        if (!confirm(`Supprimer « ${title} » et tous ses avis ?`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="text-red-700 underline">
        Supprimer
      </button>
    </form>
  );
}
