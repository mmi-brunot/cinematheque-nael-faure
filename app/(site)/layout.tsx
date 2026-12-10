import Link from "next/link";
import { Suspense } from "react";
import { NavLink } from "@/components/NavLink";
import { SeanceCount } from "@/components/SeanceCount";
import { ThemeToggle } from "@/components/ThemeToggle";
import { UserMenu } from "@/components/UserMenu";

// Notion 2.3 / exo 1 : habillage du site public (header + <main>).
// Le dossier (site) n'apparaît pas dans l'URL.

const links = [
  { href: "/", label: "Accueil" },
  { href: "/films", label: "Films" },
  { href: "/film-du-jour", label: "Film du jour" },
  { href: "/a-propos", label: "À propos" },
  { href: "/mes-seances", label: "Séances" },
];

// S3 : NavLink lit l'URL avec usePathname. Sur une route dynamique
// (/films/[slug]), Cache Components exige un <Suspense> autour : le fallback
// affiche les mêmes liens, sans le soulignement du lien actif.
function NavLinksFallback() {
  return links.map((l) => (
    <Link key={l.href} href={l.href} className="opacity-75 hover:opacity-100">
      {l.label}
    </Link>
  ));
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <nav
          aria-label="Navigation principale"
          className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4"
        >
          <Suspense fallback={<NavLinksFallback />}>
            {links.map((l) => (
              <NavLink key={l.href} href={l.href}>
                {l.label}
              </NavLink>
            ))}
          </Suspense>
          <SeanceCount />
          <ThemeToggle />
          {/* S6 : UserMenu lit la session (headers) → sous <Suspense> */}
          <div className="ml-auto">
            <Suspense fallback={null}>
              <UserMenu />
            </Suspense>
          </div>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        {children}
      </main>
    </div>
  );
}