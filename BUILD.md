# BUILD.md — correction de l'exo 3 (séance 2)

Sortie de `npm run build` sur cette branche (Next.js 16.4.6, Turbopack), exos 1 à 4 terminés :

```
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /a-propos
├ ○ /admin
├ ○ /film-du-jour
├ ○ /films
├   /films/[slug]
│ ├ ● /films/amelie
│ ├ ● /films/intouchables
│ ├ ● /films/la-haine
│ └ ● [+9 more paths]
├ ○ /mes-seances
├ ○ /perf
├ ƒ /realisateurs/[nom]
└ ƒ /recherche

○  (Static)   prerendered as static content
●  (SSG)      prerendered as static HTML (uses generateStaticParams)
ƒ  (Dynamic)  server-rendered on demand
```

| Route | Symbole | Pourquoi |
| --- | --- | --- |
| `/`, `/a-propos` | ○ | Contenu fixe, rien n'est lu dans la requête. |
| `/films` | ○ | Lit `films.json`, mais au build : le JSON ne change pas entre deux visites. |
| `/films/[slug]` | ● | `generateStaticParams` renvoie les 12 slugs : 12 fichiers HTML produits au build. |
| `/admin` | ○ | Comme `/films`. La balise `noindex` ne change pas le mode de rendu. |
| `/mes-seances`, `/perf` | ○ | Pages serveur sans données ; l'état vit dans les composants clients. |
| `/_not-found` | ○ | La page introuvable globale est elle aussi produite au build. |
| `/realisateurs/[nom]` | ƒ | Sans `generateStaticParams`, les valeurs de `[nom]` sont inconnues au build. |
| `/recherche` | ƒ | `searchParams` n'est connu qu'au moment de la requête. |
| `/film-du-jour` | ○ | Le piège : `Math.random()` ne lit rien de la requête. Le tirage a lieu une seule fois, au build : tous les visiteurs voient le même film jusqu'au prochain build. En `npm run dev`, il change à chaque rechargement. |

Piège : si l'erreur volontaire de l'exo 2 reste en place quand on ajoute `generateStaticParams`, le build échoue (`Export encountered an error on /films/inception`), car la fiche est générée au build.

> **En S3**, cette sortie change : la fiche lit l'API à chaque requête (son `generateStaticParams` est retiré) et `/film-du-jour` appelle `await connection()`. Ces deux routes passent en ƒ, puis en ◐ quand Cache Components est activé.
