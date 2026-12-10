import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import { FavoritesDocumentTitle } from "@/components/FavoritesDocumentTitle";
import { SeanceProvider } from "@/components/SeanceProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";
import { UserMenu } from '@/components/UserMenu';
// …

// Notion 2.5 : police téléchargée au build et servie par le site
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Notion 2.4 / exo 3 : le template s'applique aux titres des pages enfants
export const metadata: Metadata = {
  title: {
    template: "%s · Cinémathèque",
    default: "Cinémathèque",
  },
  description: "Le catalogue de films du BUT MMI.",
};

// Layout racine : <html>, <body>, police et contextes partagés.
// Le header a déménagé dans app/(site)/layout.tsx (exo 1).
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">
        <ThemeProvider>
          <FavoritesProvider>
            <SeanceProvider>
              {/* S3 : usePathname dans un Client Component doit être sous
                  <Suspense> avec Cache Components. Il n'affiche rien :
                  pas besoin de fallback. */}
              <Suspense>
                <FavoritesDocumentTitle />
              </Suspense>
              {children}
            </SeanceProvider>
          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
