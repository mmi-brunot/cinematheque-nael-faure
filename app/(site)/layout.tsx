import { NavLink } from "@/components/NavLink";
import { SeanceCount } from "@/components/SeanceCount";
import { ThemeToggle } from "@/components/ThemeToggle";

// Notion 2.3 / exo 1 : habillage du site public (header + <main>).
// Le dossier (site) n'apparaît pas dans l'URL.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <nav
          aria-label="Navigation principale"
          className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4"
        >
          <NavLink href="/">Accueil</NavLink>
          <NavLink href="/films">Films</NavLink>
          <NavLink href="/film-du-jour">Film du jour</NavLink>
          <NavLink href="/a-propos">À propos</NavLink>
          <NavLink href="/mes-seances">Séances</NavLink>
          <SeanceCount />
          <ThemeToggle />
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        {children}
      </main>
    </div>
  );
}
