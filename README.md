# Cinémathèque — fil d'exercices Next.js (BUT MMI 3)

Mini-application de catalogue de films, enrichie à chaque séance. Chaque séance a sa branche : `s01`, `s02`, `s03`… La branche d'une séance contient la correction de la précédente, pour que personne ne reste bloqué.

- Next.js 16.4 (App Router), React 19, TypeScript, Tailwind CSS 4
- Node.js 20.9 ou plus récent

**Vous êtes sur la branche `s03`** : elle contient la correction de la séance 2 (routing avancé). Les consignes détaillées de chaque séance sont sur le site du cours.

## Récupérer la branche de la séance

Si votre dépôt et le lien `upstream` sont déjà en place (séance 1) :

```bash
git status                 # doit être propre : committez avant de changer de branche
git fetch upstream
git switch s03             # crée la branche s03 à partir de upstream/s03
npm install
cp .env.example .env.local   # Windows : copy .env.example .env.local
```

Puis, dans **deux terminaux** :

```bash
npm run api    # terminal 1 : l'API des films sur http://localhost:4000
npm run dev    # terminal 2 : l'application sur http://localhost:3000
```

Si `git switch s03` répond que la branche est ambiguë, utilisez `git switch -c s03 --track upstream/s03`.

Votre travail de la séance 2 reste sur votre branche `s02` : il n'est pas fusionné dans `s03`.

## Structure

```
app/
  layout.tsx              <html>, <body>, police Inter, metadata (title.template), contextes
  not-found.tsx           404 globale (URL qui ne correspond à aucune route)
  globals.css
  (site)/                 pages publiques, avec le header
    layout.tsx            header + <main>
    page.tsx              /
    films/page.tsx        /films : liste chargée par FilmsClient (point de départ de l'exo 1 de S3)
    films/[slug]/         fiche film : page (API, en cascade), loading, error, not-found
    a-propos/  mes-seances/  perf/  film-du-jour/  recherche/
    realisateurs/[nom]/   films d'un réalisateur
  api/films/route.ts      relaie l'API pour FilmsClient (à supprimer après l'exo 1)
  (admin)/                administration, sans le header public
    layout.tsx            barre latérale, robots: noindex
    admin/page.tsx        /admin
components/
  FilmCard.tsx            carte (serveur) : affiche + titre en <Link>, next/image
  FilmsClient.tsx         liste chargée avec useEffect (exo 1 de S3, à réécrire)
  FilmGrid.tsx            grille partagée par /films, /recherche, /realisateurs/[nom]
  SearchForm.tsx          formulaire GET vers /recherche, sans JavaScript
  NavLink.tsx             lien actif (client)
  FavoritesProvider.tsx, FavoriteButton.tsx, FavoritesDocumentTitle.tsx
  SeanceProvider.tsx, SeanceControls.tsx, SeanceCount.tsx
  ThemeProvider.tsx, ThemeToggle.tsx, SynopsisToggle.tsx, FilmPerformance.tsx
lib/
  api.ts                  appels à l'API : getFilm, getReviews, getSimilar (getFilms : exo 1)
  films.ts                getFilms, getFilm, getFilmsByDirector, getRandomFilm, searchFilms
  slug.ts                 slug d'un nom de réalisateur
  seances-reducer.ts      reducer de la liste de séances
  types.ts                types Film et Review
  fake-films.ts           films factices (/perf)
api/server.mjs            l'API des films (Node.js, sans dépendance), délai de 1 s par requête
data/films.json           les 12 films
data/reviews.json         les avis, servis par l'API
public/posters/           affiches fictives (600 × 900, WebP)
.env.example              FILMS_API_URL, à copier en .env.local
BUILD.md                  sortie de npm run build commentée (exo 3)
```

## Correction de la séance 2 : où regarder

| Exercice | Fichiers |
| --- | --- |
| Exo 1 · Fiche film | `app/(site)/layout.tsx` (header déplacé), `lib/films.ts` (`getFilm`), `app/(site)/films/[slug]/page.tsx` (`await params`, `notFound()`), `components/FilmCard.tsx` (`<Link>`), `app/(site)/films/[slug]/not-found.tsx` |
| Exo 2 · États de chargement | `app/(site)/films/[slug]/loading.tsx`, `error.tsx` (bouton « Réessayer », prop `retry`) ; l'attente et l'erreur volontaire sont laissées en commentaire dans la fiche |
| Exo 3 · SEO et build | `app/layout.tsx` (`title.template`, `description`, police Inter), fiche (`generateMetadata`, `generateStaticParams`, affiche en `preload`), `components/FilmCard.tsx` (`sizes`), `components/FavoritesDocumentTitle.tsx`, `BUILD.md` |
| Exo 4 · Prédire avant d'exécuter | `app/(site)/a-propos` (○), `app/(site)/realisateurs/[nom]` (ƒ), `app/(site)/recherche` (ƒ), `app/(site)/film-du-jour` (○ : le même film jusqu'au prochain build) |
| Groupes de routes | `app/(site)/layout.tsx`, `app/(admin)/layout.tsx`, `app/(admin)/admin/page.tsx` |

Réponse à l'exo 2, étape 4 : avec `loading.tsx`, le squelette part tout de suite avec un statut 200 ; quand `notFound()` arrive ensuite, le statut ne peut plus changer. Next.js affiche la page introuvable et ajoute `<meta name="robots" content="noindex">`. Sans l'attente, `/films/n-existe-pas` renvoie bien 404.

Ajouts de début de S3 (déjà faits, rien à corriger) : `/film-du-jour` appelle `await connection()`, ce qui corrige le piège de l'exo 4 (un nouveau film à chaque visite, ƒ). Des `loading.tsx` dans `recherche/`, `realisateurs/[nom]/` et `film-du-jour/`, et un `<Suspense>` autour des liens du header, préparent le passage à Cache Components.

Les composants `Header`, `FilmSearch`, `BigList`, `LikeButton`… de la branche `s02` ont été remplacés par ceux listés ci-dessus. Lisez les commentaires dans les fichiers : ils expliquent les choix, pas seulement le code.

---

## Séance 3 — Données et rendu

Exercices à faire sur cette branche. Les exercices marqués **sans IA** se font avec l'éditeur et la [documentation officielle](https://nextjs.org/docs) uniquement.

Avant de commencer : copiez `.env.example` en `.env.local` (`FILMS_API_URL=http://localhost:4000`, ou l'adresse donnée en cours), lancez `npm run api` dans un terminal, puis `npm run dev` dans un autre. Ouvrez http://localhost:4000/films : vous devez voir du JSON.

L'API : `GET /films`, `/films/{slug}`, `/films/{slug}/reviews`, `/films/{slug}/similar`. Chaque requête attend 1 s ; ajoutez `?delay=0` dans l'URL pour couper le délai, ou lancez `API_DELAY=2000 npm run api` pour le changer.

### Exo 1 — Du client au serveur (sans IA)

1. Ouvrez `components/FilmsClient.tsx` : la liste est chargée avec `useEffect`. Affichez le code source de `/films` (Ctrl + U) et cherchez un titre de film.
2. Activez Cache Components dans `next.config.ts` et redémarrez le serveur.
3. Écrivez `getFilms()` dans `lib/api.ts`, puis réécrivez la liste en Server Component `async`. Supprimez `useEffect`, `useState` et `'use client'`.
4. Lisez l'erreur que Next.js affiche alors, et corrigez-la en plaçant la liste sous un `<Suspense>`.

**Réussi si** le code source de `/films` contient déjà les titres des films et que le fichier de la liste ne contient plus `'use client'`.

### Exo 2 — Chasse à la cascade

1. Mesurez le temps de chargement de la fiche film dans l'onglet Réseau. Notez-le.
2. Ramenez-le à environ 1 s avec `Promise.all`. Mesurez.
3. Déplacez les avis dans un composant `Reviews` placé sous `<Suspense>`, puis faites de même pour les films similaires.
4. *Bonus* : mettez `getFilm` en cache avec `'use cache'` et `cacheLife('days')`.

**Réussi si** vous avez noté les trois mesures (cascade, parallèle, streaming) et que le titre du film s'affiche avant les avis.

### Exo 3 — Filtre par genre

1. Au-dessus de la liste, un lien par genre (`/films?genre=drame`…), plus un lien « Tous ».
2. La page lit `searchParams` et filtre côté serveur. Le genre sélectionné est mis en évidence.
3. Un genre inconnu (`?genre=western`) affiche la liste complète ou un message clair, sans erreur.
4. *Bonus* : un champ de recherche par titre dans un `<form>` en GET (`?q=…`), combinable avec le genre.

**Réussi si** le filtre fonctionne avec JavaScript désactivé et qu'aucun fichier de cette fonctionnalité ne contient `'use client'`.

### Exo 4 — Débat express

En binôme : catalogue, avis, météo d'une séance en plein air, panier de réservation. En cache ou pas ? Quel profil `cacheLife` ? Justifiez en une phrase.

### En fin de séance

```bash
git add .
git commit -m "S3 : exercices"
git push -u origin s03
```
