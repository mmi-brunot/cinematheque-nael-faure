"use client";

import { useOptimistic, useState } from "react";
import { likeFilm } from "./actions";

// Exo 4 (bonus) : le compteur monte tout de suite (useOptimistic). Quand
// l'action se termine, React revient à la valeur réelle reçue du serveur :
// +1 si l'action a réussi, la valeur d'avant si elle a échoué.
export function LikeButton({ slug, likes }: { slug: string; likes: number }) {
  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    likes, // valeur réelle, reçue en prop depuis le serveur
    (current, delta: number) => current + delta,
  );
  const [failed, setFailed] = useState(false);

  async function like() {
    setFailed(false);
    addOptimisticLike(1); // affiché immédiatement
    const { ok } = await likeFilm(slug);
    if (!ok) setFailed(true); // échec prévu : un message, pas de page d'erreur
  }

  return (
    <form action={like} className="flex items-center gap-3">
      <button type="submit" className="rounded border px-3 py-1">
        ♥ J&apos;aime · {optimisticLikes}
      </button>
      {failed && <span role="status">Raté, réessayez.</span>}
    </form>
  );
}
