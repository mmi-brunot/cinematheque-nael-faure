import Link from "next/link";
import { GENRES } from "@/lib/genres";

type Props = { selected?: string; q?: string };

// Exo 3 : un lien par genre, plus « Tous ». Server Component : de simples
// liens <a>, qui fonctionnent sans JavaScript. La recherche en cours (?q=)
// est conservée quand on change de genre.
export function GenreFilter({ selected, q }: Props) {
  const href = (genre?: string) => {
    const params = new URLSearchParams();
    if (genre) params.set("genre", genre);
    if (q) params.set("q", q);
    const query = params.toString();
    return query ? `/films?${query}` : "/films";
  };

  const items = [{ id: undefined, label: "Tous" }, ...GENRES];

  return (
    <nav aria-label="Filtrer par genre">
      <ul className="flex flex-wrap gap-2">
        {items.map((g) => {
          const active = g.id === selected;
          return (
            <li key={g.id ?? "tous"}>
              <Link
                href={href(g.id)}
                aria-current={active ? "page" : undefined}
                className={`inline-block rounded-full border px-3 py-1 ${
                  active ? "bg-neutral-900 text-white" : "hover:bg-neutral-100"
                }`}
              >
                {g.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
