// src/state/app-state.ts
import type { Card } from "../models/card";

export type AppState = {
  results: Card[];
  deck: Card[];
  selectedCard: Card | null;
};

export type Action =
  | { type: "SearchCompleted"; results: Card[] }
  | { type: "AddToDeck"; card: Card }
  | { type: "RemoveFromDeck"; card: Card }
  | { type: "SelectCard"; card: Card };

export function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SearchCompleted":
      return { ...state, results: action.results };
    case "AddToDeck":
      if (state.deck.find(c => c.name === action.card.name)) return state;
      return { ...state, deck: [...state.deck, action.card] };
    case "RemoveFromDeck":
      return { ...state, deck: state.deck.filter(c => c !== action.card) };
    case "SelectCard":
      return { ...state, selectedCard: action.card };
    default:
      return state;
  }
}

export const initialState: AppState = {
  results: [],
  deck: [],
  selectedCard: null,
};
