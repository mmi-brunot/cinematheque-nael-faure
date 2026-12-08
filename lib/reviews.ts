import "server-only";
import { db } from "@/lib/db";
import type { Review } from "@/lib/types";

// S5 : les avis sont dans la base PostgreSQL (Neon), plus dans un tableau.
// Ils survivent aux redémarrages de npm run dev.

/** Les avis d'un film, du plus récent au plus ancien. */
export async function getReviews(slug: string): Promise<Review[]> {
  const rows = await db.review.findMany({
    where: { film: { slug } }, // filtre sur la relation : le film qui a ce slug
    orderBy: { createdAt: "desc" },
  });

  // Même forme qu'en S4 : les composants qui affichent les avis ne changent pas.
  return rows.map((r) => ({
    id: r.id,
    filmSlug: slug,
    author: r.author,
    rating: r.rating,
    comment: r.comment,
  }));
}