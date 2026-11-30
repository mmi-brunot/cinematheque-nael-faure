"use client";

import { useState } from "react";

export function SynopsisToggle({ synopsis }: { synopsis: string }) {
  const [showSynopsis, setShowSynopsis] = useState(false);

  return (
    <div className="space-y-2">
      <button
        type="button"
        aria-expanded={showSynopsis}
        onClick={() => setShowSynopsis((visible) => !visible)}
        className="rounded border px-3 py-1"
      >
        {showSynopsis ? "Masquer le synopsis" : "Voir le synopsis"}
      </button>
      {showSynopsis && <p>{synopsis}</p>}
    </div>
  );
}
