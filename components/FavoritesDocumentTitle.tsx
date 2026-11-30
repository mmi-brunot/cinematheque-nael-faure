"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/components/FavoritesProvider";

// Version S2 : chaque page a maintenant son propre titre (generateMetadata).
// On ajoute donc le compteur DEVANT le titre de la page, au lieu de le
// remplacer par « Cinémathèque » : « (1) Le Fabuleux Destin… · Cinémathèque ».
export function FavoritesDocumentTitle() {
  const { count } = useFavorites();
  const pathname = usePathname(); // le titre change à chaque navigation

  useEffect(() => {
    const pageTitle = document.title.replace(/^\(\d+\) /, "");
    document.title = count > 0 ? `(${count}) ${pageTitle}` : pageTitle;
  }, [count, pathname]);

  return null;
}
