"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type ThemeContextValue = {
  dark: boolean;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);

  return (
    <ThemeContext.Provider
      value={{ dark, toggle: () => setDark((current) => !current) }}
    >
      <div className={dark ? "theme-surface theme-dark" : "theme-surface"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error("useTheme doit être utilisé dans ThemeProvider.");
  }
  return context;
}
