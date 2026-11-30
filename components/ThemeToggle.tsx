"use client";

import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { dark, toggle } = useTheme();

  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={toggle}
      className="rounded border px-3 py-1"
    >
      {dark ? "Passer au thème clair" : "Passer au thème sombre"}
    </button>
  );
}
