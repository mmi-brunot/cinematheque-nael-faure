export type SeanceAction =
  | { type: "add"; filmId: string }
  | { type: "remove"; filmId: string }
  | { type: "clear" };

export function seancesReducer(
  state: string[],
  action: SeanceAction,
): string[] {
  switch (action.type) {
    case "add":
      return state.includes(action.filmId)
        ? state
        : [...state, action.filmId];
    case "remove":
      return state.filter((id) => id !== action.filmId);
    case "clear":
      return [];
  }
}
