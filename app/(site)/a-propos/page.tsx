import type { Metadata } from "next";

export const metadata: Metadata = { title: "À propos" };

// Exo 4 : texte fixe, aucune donnée lue → ○ Static.
// (La photo de l'équipe, si on en ajoute une avec next/image, ne change rien au symbole.)
export default function AboutPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">À propos</h1>
      <p>
        La Cinémathèque est un catalogue de films réalisé en Next.js par les
        étudiants du BUT MMI 3.
      </p>
      <p>Elle s&apos;enrichit à chaque séance du cours.</p>
    </section>
  );
}
