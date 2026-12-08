# Exo 4 de S5 · La page /stats et le piège N+1

Cette page affiche chaque film avec son nombre d'avis. Elle fonctionne, mais elle a un défaut : c'est l'objet de l'exo 4.

Elle lit la base avec Prisma : elle ne peut donc fonctionner qu'**après l'exo 1** (`lib/db.ts` créé, migration appliquée, seed lancé, au moins quelques avis en base). C'est pour cela qu'elle est fournie ici et pas directement dans `app/` : tant que `lib/db.ts` n'existe pas, elle empêcherait `npm run build` de passer.

## Mise en place

1. Créez le fichier `app/(site)/stats/page.tsx` et collez-y le code ci-dessous.
2. Ajoutez quelques avis sur plusieurs fiches (ou dans Prisma Studio).
3. Ouvrez http://localhost:3000/stats.

Le nom du champ `filmId` est celui du schéma du cours (notion 2.1). Si votre modèle `Review` utilise un autre nom pour la clé étrangère, adaptez la ligne `where`.

```tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Statistiques" };

export default function StatsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Statistiques</h1>
      <Suspense fallback={<p role="status">Calcul des statistiques…</p>}>
        <StatsTable />
      </Suspense>
    </section>
  );
}

async function StatsTable() {
  const films = await db.film.findMany({ orderBy: { title: "asc" } });

  // Le nombre d'avis de chaque film
  const rows = await Promise.all(
    films.map(async (film) => ({
      id: film.id,
      title: film.title,
      reviews: await db.review.count({ where: { filmId: film.id } }),
    })),
  );

  return (
    <table className="w-full text-left">
      <thead>
        <tr>
          <th className="py-2">Film</th>
          <th className="py-2">Avis</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className="border-t">
            <td className="py-2">{row.title}</td>
            <td className="py-2">{row.reviews}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

## Consignes

1. Activez le journal `'query'` dans `lib/db.ts`, chargez `/stats` et comptez les requêtes SQL dans le terminal de `npm run dev`.
2. Expliquez par écrit, en deux phrases, d'où vient ce nombre.
3. Réécrivez la page pour n'avoir plus qu'une requête, avec le même affichage.

**Réussi si** vous avez compté 13 requêtes avant et 1 après. Remettez ensuite le journal sur `['warn', 'error']`.
