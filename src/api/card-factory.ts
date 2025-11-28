import type { SimpleCard, MultiFaceCard } from "../models/card";

export function createSimpleCardFromJSON(c: any): SimpleCard {
  return {
    kind: "simple",
    name: c.name,
    oracle_text: c.oracle_text ?? "",
    image_url: c.image_uris?.normal ?? "",
    mana_cost: c.mana_cost ?? "",
  };
}

export function createMultiFaceCardFromJSON(c: any): MultiFaceCard {
  return {
    kind: "multi",
    name: c.name,
    mana_cost: c.mana_cost ?? c.card_faces?.[0]?.mana_cost ?? "",
    faces: c.card_faces.map((face: any) => ({
      name: face.name,
      oracle_text: face.oracle_text ?? "",
      mana_cost: face.mana_cost ?? "",
      image_url: face.image_uris?.normal ?? c.image_uris?.normal ?? "",
    })),
  };
}
