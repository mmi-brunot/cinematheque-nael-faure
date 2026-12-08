"use client";

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { seancesReducer, type SeanceAction } from "@/lib/seances-reducer";

type SeanceContextValue = {
  filmIds: number[];
  dispatch: (action: SeanceAction) => void;
};

const SeanceContext = createContext<SeanceContextValue | null>(null);

export function SeanceProvider({ children }: { children: ReactNode }) {
  const [filmIds, dispatch] = useReducer(seancesReducer, []);
  const value = useMemo(() => ({ filmIds, dispatch }), [filmIds]);

  return (
    <SeanceContext.Provider value={value}>
      {children}
    </SeanceContext.Provider>
  );
}

export function useSeances() {
  const context = useContext(SeanceContext);
  if (context === null) {
    throw new Error("useSeances doit être utilisé dans SeanceProvider.");
  }
  return context;
}
