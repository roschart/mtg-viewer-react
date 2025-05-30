// import { useState } from 'react'
import './App.css'
import { useReducer } from "react";
import { appReducer, initialState } from "./state/app-state";
import SearchPanel from "./components/SearchPanel"
import CardList from './components/CardList';
import CardDetail from './components/CardDetail';

export default function App() {
  const [state, dispatch] = useReducer(appReducer, initialState)
  return (
    <div className="flex flex-row h-full w-full">
      <SearchPanel dispatch={dispatch} results={state.results} />

      {/* Sección del Deck */}
      <section className="basis-1/4 p-4 bg-gray-100 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-2">Deck</h2>
        <ul className="space-y-1 text-gray-800">
          <CardList
            cards={state.deck}
            onClick={(card) => dispatch({type:"SelectCard", card})}
            onRemove={(card)=> dispatch({type: "RemoveFromDeck", card})}
          />
        </ul>
      </section>


      {/* Sección de Detalle */}
      <section className="basis-1/2 p-4 bg-white overflow-y-auto">
        <h2 className="text-xl font-semibold mb-2">Detalle</h2>
        <CardDetail card={state.selectedCard}/>
      </section>
    </div>
  );
}
