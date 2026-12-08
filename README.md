# Cinémathèque — fil d'exercices Next.js (BUT MMI 3)

Mini-application de catalogue de films, enrichie à chaque séance. Chaque séance a sa branche : `s01`, `s02`, `s03`… La branche d'une séance contient la correction de la précédente, pour que personne ne reste bloqué.

- Next.js 16.4 (App Router), React 19, TypeScript, Tailwind CSS 4
- Node.js 20.19 ou plus récent (minimum de Prisma 7 ; Node 22 recommandé)

**Vous êtes sur la branche `s05`** : elle contient la correction de la séance 4 (Server Actions, Zod, `useActionState`, avis en mémoire). Les consignes détaillées de chaque séance sont sur le site du cours.

## Récupérer la branche de la séance

```bash
git status                 # doit être propre : committez avant de changer de branche
git fetch upstream
git switch s05             # crée la branche s05 à partir de upstream/s05
npm install                # installe Zod, ajouté en S4
node -v                    # 20.19 ou plus récent, exigé par Prisma 7
```

Puis, dans deux terminaux : `npm run api` et `npm run dev`, comme en S3 et S4. L'API sert encore les films jusqu'à l'exo 2, où la base prend le relais.

Si `git switch s05` répond que la branche est ambiguë, utilisez `git switch -c s05 --track upstream/s05`.

Votre travail de la séance 4 reste sur votre branche `s04` : il n'est pas fusionné dans `s05`.

### La base de données (exo 1)

Créez votre base **avant la séance** sur [Neon](https://console.neon.tech) (offre gratuite) :

1. Créez un projet : une base vide `neondb` est créée avec lui.
2. À « Your connection strings are ready », choisissez **2. Just give me the connection strings**.
3. Copiez **les deux variables**, `DATABASE_URL` (URL directe) et `DATABASE_URL_POOLED` (hôte en `-pooler`), dans **`.env`**. **Affichez d'abord le mot de passe** (icône en forme d'œil) ou utilisez le bouton de copie : copié tel qu'affiché, il vaut `********` et `migrate dev` échoue avec `P1000: Authentication failed`. Le vrai mot de passe commence en général par `npg_`.
4. À « Next, set up Claude Code to work with Neon », choisissez **2. Skip for now**.

Puis, dans le projet :

```bash
npm install -D prisma@7 tsx @types/pg
npm install @prisma/client@7 @prisma/adapter-pg pg dotenv
npx prisma init --output ../app/generated/prisma --no-skills
```

- **Fixez la version 7** (`prisma@7`, `@prisma/client@7`) : sur npm, le tag `latest` pointe vers une préversion de Prisma 8.
- **`--no-skills`** évite que `init` crée `.claude/`, `.agents/`, `.windsurf/` et `skills-lock.json` (des fiches pour assistants IA). Si c'est déjà fait : `Remove-Item -Recurse -Force .claude, .agents, .windsurf, skills-lock.json` (PowerShell).
- Le fichier de configuration créé s'appelle **`prisma7.config.ts`** (le cours écrit `prisma.config.ts`) : les deux noms fonctionnent, gardez celui qui a été créé.
- `init` écrit dans `.env` une `DATABASE_URL` d'exemple en `prisma+postgres://localhost…` : **remplacez-la** par vos deux lignes Neon.
- Ignorez le message « Run prisma db pull » : la base est vide, c'est `npx prisma migrate dev` qui crée les tables. Lancez toujours le CLI avec **`npx`**.
- Vérifiez avec `git status` que `.env` n'apparaît pas avant votre premier commit. `.env.example` liste les variables attendues, sans leurs valeurs.

## Structure

```
app/
  layout.tsx              <html>, <body>, police Inter, metadata, contextes
  not-found.tsx           404 globale
  (site)/                 pages publiques, avec le header
    films/page.tsx        /films : liste chargée sur le serveur, filtre par genre et recherche (?genre=, ?q=)
    films/[slug]/         fiche film : page, Reviews, Similar, loading, error, not-found
      actions.ts          Server Actions : addReview (Zod), likeFilm (S4)
      ReviewForm.tsx      formulaire d'avis (useActionState), SubmitButton.tsx (useFormStatus)
      Likes.tsx, LikeButton.tsx   « J'aime » optimiste (useOptimistic)
    a-propos/  mes-seances/  perf/  film-du-jour/  recherche/  realisateurs/[nom]/
  (admin)/                administration, sans le header public
components/
  FilmList.tsx            liste des films (Server Component async)
  GenreFilter.tsx         un lien par genre
  FilmFilterForm.tsx      recherche par titre, formulaire GET
  FilmCard.tsx, FilmGrid.tsx, NavLink.tsx, SearchForm.tsx, …
lib/
  api.ts                  appels à l'API des films : getFilms, getFilmsByGenre, getFilm, getSimilar
  reviews.ts              les avis, dans un tableau en mémoire (S4) : remplacé par la base en S5
  likes.ts                les « J'aime », en mémoire (S4)
  schemas.ts              schéma Zod des avis (S4)
  genres.ts               libellés des genres
  films.ts                lecture de data/films.json (accueil, admin, recherche, réalisateurs)
  types.ts                types Film et Review
api/server.mjs            l'API des films (npm run api)
data/                     films.json (données du seed en S5), reviews.json
exercices/exo4-stats.md   la page /stats de l'exo 4 de S5, à copier après l'exo 1
```

## Correction de la séance 4 : où regarder

| Exercice | Fichiers |
| --- | --- |
| Exo 1 · Ajouter un avis | `app/(site)/films/[slug]/actions.ts` (`addReview`, `revalidatePath`), `ReviewForm.tsx` (`addReview.bind(null, slug)`), `Reviews.tsx` (`connection()`), `lib/reviews.ts` |
| Exo 2 · Formulaire blindé | `lib/schemas.ts` (Zod 4 : `{ error: … }`, `z.coerce.number()`), `actions.ts` (`safeParse`, `z.flattenError`, valeurs renvoyées), `ReviewForm.tsx` (`useActionState`, `defaultValue`, `aria-describedby`), `SubmitButton.tsx` (`useFormStatus`) |
| Exo 3 · Attaque et défense | Le schéma, plus la vérification du slug dans l'action (`getFilm`) : le slug passé par `bind` voyage lui aussi par le navigateur. Exemples d'attaques et de lignes qui les bloquent ci-dessous. |
| Exo 4 · Optimiste (bonus) | `lib/likes.ts`, `likeFilm` dans `actions.ts` (échec renvoyé, pas lancé), `Likes.tsx` (lecture avec `connection()`), `LikeButton.tsx` (`useOptimistic`) |

| Attaque tentée | Ligne du schéma qui l'a bloquée |
| --- | --- |
| Note de 7 après avoir retiré `max` dans les DevTools | `.max(5, { error: "Note entre 1 et 5." })` |
| Note « abc » rejouée en cURL | `z.coerce.number({ error: "La note doit être un nombre." })` |
| Note de 2,5 | `.int({ error: "La note doit être un entier." })` |
| Pseudo de trois espaces | `.trim()` puis `.min(2, …)` sur `author` |
| Commentaire de 600 caractères | `.max(500, { error: "500 caractères maximum." })` |
| Champ `comment` retiré de la requête | `z.string({ error: "Le commentaire est obligatoire." })` (`formData.get` renvoie `null`) |
| Slug modifié dans le champ caché de l'action | hors schéma : `getFilm(slug)` dans l'action renvoie « Film introuvable. » |

Lisez les commentaires dans ces fichiers : ils expliquent les choix, pas seulement le code. En S5, seules les lignes « enregistrer » et « lire » changent : `saveReview(…)` devient `db.review.create(…)`, et `getReviews(slug)` devient une lecture Prisma.

---

## Séance 5 — Base de données

Exercices du matin, sur cette branche. Les exercices marqués **sans IA** se font avec l'éditeur et la documentation uniquement.

### Exo 1 — Schéma et seed

1. Installez Prisma 7 et initialisez-le avec `--no-skills` (notion 2.2). Dans `.env`, remplacez la `DATABASE_URL` d'exemple par vos deux lignes Neon, et vérifiez que `.env` est ignoré par Git.
2. Complétez `schema.prisma` : le modèle `Film` et un modèle `Review` avec auteur, note de 1 à 5, commentaire, date de création et relation vers `Film`.
3. Lancez la première migration (`--name init`), puis `prisma generate`.
4. Écrivez `prisma/seed.ts` pour insérer les 12 films de `data/films.json`, et lancez-le deux fois de suite.
5. Créez `lib/db.ts` avec le client unique.

**Réussi si** Prisma Studio affiche exactement 12 films après deux exécutions du seed, et que le dossier `prisma/migrations/` est commité.

### Exo 2 — Brancher la lecture (sans IA)

1. Créez `lib/data.ts` et faites lire la base à la liste `/films`, à la fiche `/films/[slug]` et au filtre par genre (`?genre=…`).
2. Sur la fiche, affichez les avis avec `include`, triés du plus récent au plus ancien.
3. Supprimez tout import de `data/films.json` dans `app/` et `components/`.
4. Branchez l'action `addReview` de S4 sur `db.review.create`.

**Réussi si** un avis ajouté reste affiché après un arrêt et un redémarrage de `npm run dev`, et qu'un film modifié dans Prisma Studio apparaît modifié sur le site.

### Exo 3 — Mini back-office

1. `/admin/films` : un tableau (titre, année, réalisateur, nombre d'avis), avec sur chaque ligne un lien Modifier et un bouton Supprimer.
2. `/admin/films/new` : un formulaire de création ; `/admin/films/[id]/edit` : le même formulaire, prérempli.
3. Le bouton Supprimer demande une confirmation.
4. Un seul schéma Zod `FilmSchema` sert à la création et à la modification. Les genres sont saisis séparés par des virgules.

**Réussi si** vous créez, modifiez puis supprimez un film sans quitter le navigateur ; une année à 1700 ou un titre vide est refusé avec un message sous le champ ; un slug déjà utilisé produit un message lisible, pas une page d'erreur.

### Exo 4 — Le piège N+1

La page `/stats` est fournie dans [`exercices/exo4-stats.md`](exercices/exo4-stats.md) : copiez-la dans `app/(site)/stats/page.tsx` une fois l'exo 1 terminé. Activez le journal `'query'` dans `lib/db.ts`, comptez les requêtes SQL, expliquez ce nombre en deux phrases, puis réécrivez la page pour n'avoir plus qu'une requête.

**Réussi si** vous avez compté 13 requêtes avant et 1 après, avec le même affichage.

### En fin de séance

```bash
git status                 # .env ne doit PAS apparaître
git add .
git commit -m "S5 : exercices"
git push -u origin s05
```
