export type SeanceAction =
  | { type: "add"; filmId: number }
  | { type: "remove"; filmId: number }
  | { type: "clear" };

export function seancesReducer(
  state: number[],
  action: SeanceAction,
): number[] {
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
