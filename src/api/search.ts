import type { Card } from "../models/card";
import { createSimpleCardFromJSON, createMultiFaceCardFromJSON } from "./card-factory";


export async function search(query: string): Promise<Card[]> {
    const res = await fetch(`https://api.scryfall.com/cards/search?q=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (!data.data) return [];

    return data.data.map((c: any): Card => {
        return c.card_faces && Array.isArray(c.card_faces)
            ? createMultiFaceCardFromJSON(c)
            : createSimpleCardFromJSON(c);
    });

}