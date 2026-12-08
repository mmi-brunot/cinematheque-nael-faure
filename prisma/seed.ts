import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";
import films from "../data/films.json";

// Le seed tourne hors de Next.js : il crée son propre client.
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

async function main() {
  // Exo 1 : l'id numérique du JSON est écarté, la base génère le sien (cuid).
  // skipDuplicates s'appuie sur le @unique du slug : relancer le seed ne crée
  // pas de doublons.
  const { count } = await db.film.createMany({
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- id écarté exprès
    data: films.map(({ id, ...film }) => film),
    skipDuplicates: true,
  });
  console.log(`${count} film(s) ajouté(s)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
