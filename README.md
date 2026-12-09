# Cinémathèque — fil d'exercices Next.js (BUT MMI 3)

Mini-application de catalogue de films, enrichie à chaque séance. Chaque séance a sa branche : `s01`, `s02`, `s03`… La branche d'une séance contient la correction de la précédente, pour que personne ne reste bloqué.

- Next.js 16.4 (App Router), React 19, TypeScript, Tailwind CSS 4
- Node.js 20.19 ou plus récent (minimum de Prisma 7 ; Node 22 recommandé)

**Vous êtes sur la branche `s06`** : elle contient la correction de la séance 5 (Prisma 7, seed, lecture et écriture en base, back-office, piège N+1). Les consignes détaillées de chaque séance sont sur le site du cours.

## Récupérer la branche de la séance

```bash
git status                 # doit être propre : committez avant de changer de branche
git fetch upstream
git switch s06             # crée la branche s06 à partir de upstream/s06
npm install
```

Si `git switch s06` répond que la branche est ambiguë, utilisez `git switch -c s06 --track upstream/s06`. Votre travail de la séance 5 reste sur votre branche `s05`.

### Réaligner la base de la Cinémathèque (une fois)

Votre `.env` (non suivi par Git) reste en place. Mais votre base Neon contient **votre** migration `init` de S5, alors que `s06` apporte celle du corrigé, sous un autre nom : Prisma verrait deux historiques différents. Cette base ne contient que des données de test, on repart de zéro :

```bash
npx prisma migrate reset   # vide la base et rejoue les migrations de la branche
npx prisma generate
npx prisma db seed         # les 12 films
npm run dev
```

**Uniquement sur la base de la Cinémathèque**, jamais sur celle de votre projet. Plus besoin de `npm run api` : tout vient de la base.

## Structure

```
app/
  (site)/
    films/page.tsx            /films : liste lue en base, filtre ?genre= et ?q=
    films/[slug]/             fiche : page (film + avis en une requête), Reviews, Similar,
                              ReviewForm, actions.ts (addReview, likeFilm, deleteReview)
    stats/page.tsx            /stats : nombre d'avis par film, en une requête (_count)
    mes-seances/  recherche/  realisateurs/[nom]/  film-du-jour/  a-propos/  perf/
  (admin)/
    admin/page.tsx            tableau de bord
    admin/films/              back-office : liste, new/, [id]/edit/, actions.ts
components/
  admin/FilmForm.tsx          formulaire commun création / modification (useActionState)
  admin/DeleteFilmButton.tsx  suppression avec confirm()
  SeanceControls.tsx          reçoit les films en props (Client Component)
lib/
  db.ts                       le client Prisma unique
  data.ts                     toutes les lectures de la base
  schemas.ts                  reviewSchema (S4), FilmSchema (S5)
prisma/
  schema.prisma               Film 1—n Review, id entiers (autoincrement)
  migrations/                 l'historique de la base, commité
  seed.ts                     les 12 films de data/films.json, sans doublon
prisma7.config.ts             configuration du CLI Prisma (URL, migrations, seed)
```

## Correction de la séance 5 : où regarder

| Exercice | Fichiers |
| --- | --- |
| Exo 1 · Schéma et seed | `prisma/schema.prisma` (id entiers), `prisma/migrations/`, `prisma/seed.ts` (`createMany` + `skipDuplicates`, id du JSON écarté), `lib/db.ts` |
| Exo 2 · Brancher la lecture | `lib/data.ts`, `components/FilmList.tsx`, `app/(site)/films/[slug]/page.tsx` (`include` des avis triés), `Reviews.tsx` (props), `actions.ts` (`db.review.create`), `SeanceControls.tsx` + `mes-seances/page.tsx` ; `lib/films.ts`, `lib/api.ts` et `lib/reviews.ts` sont supprimés |
| Exo 3 · Mini back-office | `app/(admin)/admin/films/` (liste, `new`, `[id]/edit`, `actions.ts`), `components/admin/`, `FilmSchema` dans `lib/schemas.ts` (genres séparés par des virgules, année ≥ 1888), slug en double : erreur `P2002` attrapée |
| Exo 4 · Le piège N+1 | `app/(site)/stats/page.tsx` et `getFilmsWithReviewCount()` : 13 requêtes avant, 1 après (`_count`) |

À savoir : les `id` ne se suivent pas forcément. Un `createMany` avec `skipDuplicates` consomme des numéros même quand il n'insère rien : après deux seeds, le premier film créé au back-office peut recevoir l'`id` 25. C'est normal en PostgreSQL.

**Point de départ de S6** : `deleteReview` (dans `app/(site)/films/[slug]/actions.ts`) supprime n'importe quel avis pour n'importe qui. Elle n'est pas sûre, exprès : c'est l'exo 2.

---

## Séance 6 — Authentification, autorisation, déploiement

Exercices à faire sur cette branche. Les exercices marqués **sans IA** se font avec l'éditeur et la documentation uniquement.

### Exo 1 — Comptes

1. Installez Better Auth (notion 2.2), générez les tables, migrez. Secret : `npx auth@latest secret` (fonctionne sous Windows).
2. Créez les pages `/inscription` et `/connexion`, et un bouton de déconnexion.
3. Affichez « Bonjour nom » ou « Se connecter » dans le header (sous `<Suspense>`).
4. Le formulaire d'avis n'apparaît qu'aux connectés. L'avis est lié à `userId` ; le champ pseudo disparaît du formulaire et du schéma Zod.

**Réussi si** un avis publié affiche le nom du compte connecté, et que vous savez montrer dans Prisma Studio où est rangé le mot de passe et sous quelle forme.

### Exo 2 — Propriétaire seulement (sans IA)

1. Un bouton Supprimer sous les avis de l'utilisateur connecté.
2. Réécrivez `deleteReview` pour qu'elle refuse côté serveur toute suppression d'un avis qui n'appartient pas à l'appelant.
3. Testez le contournement avec l'identifiant d'un avis d'un autre compte.

**Réussi si** l'action appelée avec l'identifiant d'un avis étranger est refusée côté serveur, et que l'avis est toujours en base.

### Exo 3 — Rôle admin

1. Champ `role` (`USER` par défaut, `input: false`), passez votre compte en `ADMIN` dans Prisma Studio.
2. `proxy.ts` redirige vers `/connexion` tout visiteur sans session qui demande `/admin`.
3. Dans **chaque page** de `/admin`, `requireAdminPage()` avant de lire les données. Un layout seul ne protège pas : la page et ses données partent quand même.
4. Dans chaque action du back-office, `requireAdmin()` en première ligne.
5. Répondez par écrit : pourquoi le proxy seul ne suffit-il pas ?

**Réussi si** un compte USER ne voit pas `/admin`, et qu'en appelant directement l'action de suppression d'un film avec ce compte, le film reste en base.

### En fin de séance

```bash
git status                 # .env ne doit PAS apparaître
git add .
git commit -m "S6 : exercices"
git push -u origin s06
```
