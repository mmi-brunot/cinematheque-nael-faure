// Exo 4 (bonus) : nombre de « J'aime » par film, en mémoire comme les avis.
const store = globalThis as unknown as { likes?: Map<string, number> };
store.likes ??= new Map();

export function getLikes(slug: string): number {
  return store.likes!.get(slug) ?? 0;
}

export function addLike(slug: string): number {
  const likes = getLikes(slug) + 1;
  store.likes!.set(slug, likes);
  return likes;
}
