# Cinémathèque — fil d'exercices Next.js (BUT MMI 3)

Mini-application de catalogue de films, enrichie à chaque séance. Chaque séance a sa branche : `s01`, `s02`, `s03`… La branche d'une séance contient la correction de la précédente, pour que personne ne reste bloqué.

- Next.js 16.4 (App Router), React 19, TypeScript, Tailwind CSS 4
- Node.js 20.9 ou plus récent

**Vous êtes sur la branche `s04`** : elle contient la correction de la séance 3 (données et rendu). Les consignes détaillées de chaque séance sont sur le site du cours.

## Récupérer la branche de la séance

Si votre dépôt et le lien `upstream` sont déjà en place (séance 1) :

```bash
git status                 # doit être propre : committez avant de changer de branche
git fetch upstream
git switch s04             # crée la branche s04 à partir de upstream/s04
npm install
npm install zod            # Zod 4 : vérifiez la version dans package.json
```

`.env.local` (créé en S3) reste en place quand on change de branche. Sinon : `cp .env.example .env.local` (Windows : `copy .env.example .env.local`).

Puis, dans **deux terminaux** :

```bash
npm run api    # terminal 1 : l'API des films sur http://localhost:4000
npm run dev    # terminal 2 : l'application sur http://localhost:3000
```

Si `git switch s04` répond que la branche est ambiguë, utilisez `git switch -c s04 --track upstream/s04`.

Votre travail de la séance 3 reste sur votre branche `s03` : il n'est pas fusionné dans `s04`.

## Structure

```
app/
  layout.tsx              <html>, <body>, police Inter, metadata, contextes
  not-found.tsx           404 globale
  (site)/                 pages publiques, avec le header
    films/page.tsx        /films : liste chargée sur le serveur, filtre par genre et recherche (?genre=, ?q=)
    films/[slug]/         fiche film : page, Reviews, Similar, loading, error, not-found
    a-propos/  mes-seances/  perf/  film-du-jour/  recherche/  realisateurs/[nom]/
  (admin)/                administration, sans le header public
components/
  FilmList.tsx            liste des films (Server Component async)
  GenreFilter.tsx         un lien par genre
  FilmFilterForm.tsx      recherche par titre, formulaire GET
  FilmCard.tsx, FilmGrid.tsx, NavLink.tsx, SearchForm.tsx, …
lib/
  api.ts                  appels à l'API des films : getFilms, getFilmsByGenre, getFilm, getSimilar
  reviews.ts              les avis, dans un tableau en mémoire (S4)
  genres.ts               libellés des genres
  films.ts                lecture de data/films.json (accueil, admin, recherche, réalisateurs)
  types.ts                types Film et Review
api/server.mjs            l'API des films (npm run api)
data/                     films.json, reviews.json
```

## Correction de la séance 3 : où regarder

| Exercice | Fichiers |
| --- | --- |
| Exo 1 · Du client au serveur | `next.config.ts` (`cacheComponents: true`), `lib/api.ts` (`getFilms`), `components/FilmList.tsx` ; `FilmsClient.tsx` et `app/api/films/route.ts` sont supprimés |
| Exo 2 · Chasse à la cascade | `app/(site)/films/[slug]/page.tsx`, `Reviews.tsx`, `Similar.tsx` (chacun sous `<Suspense>`) ; bonus : `getFilm` avec `'use cache'` et `cacheLife('days')` |
| Exo 3 · Filtre par genre | `app/(site)/films/page.tsx` (`searchParams` lu sous `<Suspense>`), `components/GenreFilter.tsx`, `components/FilmFilterForm.tsx`, `lib/genres.ts`, `getFilmsByGenre` dans `lib/api.ts` |
| Exo 4 · Débat express | commentaires de `lib/api.ts` : catalogue en cache (`hours`), avis sans cache |

Mesures de l'exo 2 (API à 1 s par requête) : cascade 3 s ; `Promise.all` 1 s, mais rien ne s'affiche avant ; streaming : titre à 1 s, avis à 2 s ; avec `getFilm` en cache, titre immédiat.

Piège de l'exo 2 : avec `Promise.all`, un slug inconnu affiche `error.tsx` au lieu de la page introuvable, car l'API renvoie 404 pour les avis d'un film inconnu.

**Changement de départ de S4** : les avis ne viennent plus de l'API. Ils sont dans `lib/reviews.ts`, un tableau en mémoire (initialisé avec `data/reviews.json`), lu par `Reviews.tsx` avec `connection()`. Ils disparaissent à chaque redémarrage de `npm run dev` : c'est voulu, la base de données arrive en S5.

---

## Séance 4 — Server Actions et formulaires

Exercices à faire sur cette branche. Les exercices marqués **sans IA** se font avec l'éditeur et la [documentation officielle](https://nextjs.org/docs) uniquement.

### Exo 1 — Ajouter un avis (sans IA)

1. Sous la fiche film, un formulaire : pseudo, note de 1 à 5, commentaire.
2. Une Server Action dans `actions.ts` lit le `FormData`, enregistre l'avis avec `addReview` de `lib/reviews.ts` et appelle `revalidatePath`.
3. La liste des avis s'affiche sous le formulaire.
4. Désactivez JavaScript dans les DevTools et publiez un deuxième avis.

**Réussi si** l'avis apparaît dans la liste sans rechargement manuel, avec et sans JavaScript, et que l'onglet Réseau montre une requête POST.

### Exo 2 — Formulaire blindé

1. Dans `lib/schemas.ts`, un schéma Zod : pseudo de 2 à 30 caractères, note entière de 1 à 5, commentaire de 10 à 500 caractères. Messages en français.
2. L'action utilise `safeParse` et renvoie les erreurs par champ.
3. Le formulaire passe en Client Component avec `useActionState` : une erreur sous chaque champ concerné.
4. En cas d'erreur, les valeurs saisies restent dans les champs.
5. Le bouton affiche « Envoi… » et est désactivé pendant la requête, grâce à `useFormStatus`.

**Réussi si** un envoi avec un pseudo d'un caractère et une note de 7 (après avoir retiré `max` dans les DevTools) affiche deux messages sous les bons champs, sans perdre le commentaire.

### Exo 3 — Attaque et défense (sans IA)

En binôme : l'attaquant retire `required`, `min`, `max`, `maxLength` dans les DevTools, envoie des données invalides, puis rejoue la requête POST copiée en cURL. Le défenseur vérifie qu'aucun avis invalide n'est enregistré. On inverse les rôles.

**Réussi si** aucune donnée invalide n'est enregistrée et que chacun a noté ci-dessous une attaque tentée et la ligne de schéma qui l'a bloquée.

| Attaque tentée | Ligne du schéma qui l'a bloquée |
| --- | --- |
| Note de 7 après avoir retiré `max` dans les DevTools | `.max(5, { error: "Note entre 1 et 5." })` |
| Note « abc » rejouée en cURL | `z.coerce.number({ error: "La note doit être un nombre." })` |
| Note de 2,5 | `.int({ error: "La note doit être un entier." })` |
| Pseudo de trois espaces | `.trim()` puis `.min(2, …)` sur `author` |
| Commentaire de 600 caractères | `.max(500, { error: "500 caractères maximum." })` |
| Champ `comment` retiré de la requête | `z.string({ error: "Le commentaire est obligatoire." })` (`formData.get` renvoie `null`) |
| Slug modifié dans le champ caché de l'action (`pas-un-film`) | pas dans le schéma : `getFilm(slug)` dans l'action renvoie « Film introuvable. » |

### Exo 4 — Optimiste (bonus)

Un bouton « J'aime » avec son compteur, qui augmente immédiatement grâce à `useOptimistic`. La Server Action attend 1 s et échoue une fois sur deux (`Math.random() < 0.5`) en renvoyant un échec, sans `throw`.

**Réussi si** le compteur monte tout de suite, puis redescend tout seul quand l'action échoue, sans page d'erreur.

### En fin de séance

```bash
git add .
git commit -m "S4 : exercices"
git push -u origin s04
```
