export default function FilmLoading() {
    return (
      <article className="space-y-4 p-6 max-w-2xl mx-auto animate-pulse">
        {/* Squelette du titre */}
        <div className="h-10 bg-neutral-200 dark:bg-neutral-800 rounded w-3/4"></div>
        
        {/* Squelette de l'année et du réalisateur */}
        <div className="h-6 bg-neutral-200 dark:bg-neutral-800 rounded w-1/2"></div>
        
        {/* Squelette du synopsis */}
        <div className="space-y-2 pt-4">
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-full"></div>
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-5/6"></div>
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-4/6"></div>
        </div>
      </article>
    );
  }