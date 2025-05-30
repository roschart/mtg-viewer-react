import { useState } from "react";
import { search } from "../api/search";
import type { Dispatch } from "react";
import type { Action } from "../state/app-state";
import CardList from "./CardList";
import type { Card } from "../models/card";

type Props = {
    dispatch: Dispatch<Action>;
    results: Card[];
};


export default function SearchPanel({ dispatch, results }: Props) {
    const [query, setQuery] = useState("");

    async function handleSearch() {
        if (!query.trim()) return;
        const results = await search(query);
        dispatch({ type: "SearchCompleted", results });
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Enter") {
            handleSearch();
        }
    }

    function handleClick(card: Card) {
        dispatch({type: "AddToDeck", card})
        dispatch({ type: "SelectCard", card });
    }
    

    return (
        <section className="basis-1/4 p-4 bg-white shadow overflow-y-auto">
            <input
                type="text"
                placeholder="Nombre de carta"
                className="border p-2 rounded w-full mb-2"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
            />
            <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
                onClick={handleSearch}
            >
                Buscar
            </button>
            <ul className="mt-4 space-y-1 text-sm text-gray-700">
                <CardList cards={results} onClick={handleClick} />
            </ul>

        </section>
    );
}
