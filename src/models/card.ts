export type Card = SimpleCard | MultiFaceCard;

export type SimpleCard = {
  kind: "simple";
  name: string;
  mana_cost: string;
  oracle_text: string;
  image_url: string;
};

export type MultiFaceCard = {
  kind: "multi";
  name: string;
  mana_cost: string;
  faces: {
    name: string;
    mana_cost: string;
    oracle_text: string;
    image_url: string;
  }[];
};
