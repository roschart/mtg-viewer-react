// src/components/CardDetail.tsx
import type { Card } from "../models/card";

type Props = {
  card: Card | null;
};

export default function CardDetail({ card }: Props) {
  if (!card) {
    return <p className="text-gray-500">Selecciona una carta para ver detalles</p>;
  }

  if (card.kind === "simple") {
    return (
      <div>
        <h3 className="text-lg font-semibold mb-2">{card.name} {card.mana_cost}</h3>
        <img src={card.image_url} alt={card.name} className="max-w-full h-auto mb-2" />
        <p>{card.oracle_text}</p>
      </div>
    );
  }

  if (card.kind === "multi") {
    return (
      <div>
        <h3 className="text-lg font-semibold mb-2">{card.name} {card.mana_cost}</h3>
        {card.faces.map((face, i) => (
          <div key={i} className="mb-4">
            <h4 className="font-semibold">{face.name} {face.mana_cost}</h4>
            <img src={face.image_url} alt={face.name} className="max-w-full h-auto mb-1" />
            <p>{face.oracle_text}</p>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
