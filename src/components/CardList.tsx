// src/components/CardList.tsx
import type { Card } from "../models/card";

    type Props = {
    cards: Card[];
    onClick: (card: Card) => void;
    onRemove?: (card: Card) => void;
    };

export default function CardList({ cards, onClick, onRemove }: Props) {
  if (cards.length === 0) {
    return <li>Cards not found</li>;
  }

  return (
    <>
      {cards.map((card, index) => (
        <li
          key={index}
          className="flex justify-between items-center cursor-pointer hover:bg-gray-100 px-1"
          onClick={() => onClick(card)}
        >
          <span>{card.name} {card.mana_cost}</span>
          {onRemove && (
            <a
              href="#"
              className="ml-2 text-sm text-red-600 hover:underline"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onRemove(card);
              }}
            >
              elim
            </a>
          )}
        </li>
      ))}
    </>
  );
}
