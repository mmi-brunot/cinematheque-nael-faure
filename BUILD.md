# Rapport de Build (Exo 3.5)

Analyse des symboles de rendu pour chaque route de l'application :

| Route | Symbole | Type de rendu | Explication |
| :--- | :---: | :--- | :--- |
| `/` (Accueil) | ○ | Statique (Static) | Généré en HTML statique au moment du build. |
| `/films` (Catalogue) | ○ | Statique (Static) | Généré en HTML statique au moment du build. |
| `/films/[slug]` (Fiche film) | ● | SSG (Static Generation) | Pré-généré pour tous les slugs grâce à `generateStaticParams`. |
| `/mes-seances` (Mes séances) | ƒ | Dynamique (Dynamic) | Rendu à chaque requête serveur (Client component avec état). |
| `/a-propos` (À propos) | ○ | Statique (Static) | Généré en HTML statique au moment du build. |

> **Légende des symboles Next.js :**
> * `○` : Page statique, servie instantanément depuis le cache.
> * `●` : Page générée dynamiquement au build via des paramètres statiques (`generateStaticParams`).
> * `ƒ` : Page dynamique calculée à la volée à chaque requête utilisateur.