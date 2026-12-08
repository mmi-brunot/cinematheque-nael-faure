import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";
import films from "../data/films.json";
import reviews from "../data/reviews.json";

// Le seed tourne hors de Next.js : il crée son propre client.
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

async function main() {
  // 1. Les 12 films. upsert sur le slug : relancer le seed ne crée pas de
  //    doublons. L'id du JSON n'est pas inséré : c'est autoincrement() qui
  //    numérote (1 à 12 sur une base vide), sinon le compteur de PostgreSQL ne
  //    bougerait pas et le premier film créé dans le back-office planterait.
  for (const { id: _id, ...film } of films) {
    await db.film.upsert({
      where: { slug: film.slug },
      update: film,
      create: film,
    });
  }

  // 2. Les avis d'exemple, seulement si la table est vide (sinon doublons).
  if ((await db.review.count()) === 0) {
    const ids = new Map(
      (await db.film.findMany({ select: { id: true, slug: true } })).map((f) => [f.slug, f.id]),
    );
    await db.review.createMany({
      data: reviews
        .filter((r) => ids.has(r.filmSlug))
        .map((r) => ({
          author: r.author,
          rating: r.rating,
          comment: r.comment,
          filmId: ids.get(r.filmSlug)!,
        })),
    });
  }

  console.log(`${await db.film.count()} films, ${await db.review.count()} avis en base`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());