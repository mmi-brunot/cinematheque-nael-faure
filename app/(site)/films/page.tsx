import type { Metadata } from "next";
import { FilmsClient } from "@/components/FilmsClient";
import { SearchForm } from "@/components/SearchForm";

export const metadata: Metadata = { title: "Films" };

// S3 : les films viennent désormais de l'API (FILMS_API_URL).
// Point de départ de l'exo 1 : la liste est chargée côté client par FilmsClient.
// La recherche reste envoyée à /recherche (exo 4 de S2).
export default function FilmsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold">Films</h1>
      <SearchForm />
      <FilmsClient />
    </section>
  );
}
