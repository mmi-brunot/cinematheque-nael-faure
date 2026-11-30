'use client';

import { useEffect } from 'react';

export default function FilmError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="space-y-4 p-8 text-center max-w-md mx-auto my-12 border border-red-200 rounded-lg bg-red-50 dark:bg-red-950/20 dark:border-red-900">
      <h1 className="text-2xl font-bold text-red-600 dark:text-red-400">Oups ! Une erreur est survenue</h1>
      <p className="text-neutral-700 dark:text-neutral-300">{error.message}</p>
      <button
        onClick={() => reset()}
        className="rounded bg-black px-4 py-2 text-white hover:bg-neutral-800 transition-colors"
      >
        Réessayer
      </button>
    </section>
  );
}