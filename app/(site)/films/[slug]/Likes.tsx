import { connection } from "next/server";
import { getLikes } from "@/lib/likes";
import { LikeButton } from "./LikeButton";

// Exo 4 : le nombre de « J'aime » est lu à chaque requête (mémoire du
// serveur), comme les avis, puis passé au bouton client.
export async function Likes({ slug }: { slug: string }) {
  await connection();
  return <LikeButton slug={slug} likes={getLikes(slug)} />;
}
