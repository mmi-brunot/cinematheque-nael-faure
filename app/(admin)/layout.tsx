import type { Metadata } from "next";
import Link from "next/link";

// Notion 2.3 : l'administration a son propre habillage, sans le header public.
export const metadata: Metadata = {
  title: "Administration", // « Administration · Cinémathèque »
  robots: { index: false }, // pas d'admin dans les moteurs de recherche
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[220px_1fr]">
      <aside className="space-y-4 bg-neutral-900 p-4 text-white">
        <p className="font-bold">Cinémathèque · admin</p>
        <nav aria-label="Administration" className="flex flex-col gap-2">
          <Link href="/admin">Tableau de bord</Link>
          <Link href="/admin/films">Films</Link>
          <Link href="/" className="opacity-75">
            ← Voir le site
          </Link>
        </nav>
      </aside>
      <main className="min-w-0 p-6">{children}</main>
    </div>
  );
}
