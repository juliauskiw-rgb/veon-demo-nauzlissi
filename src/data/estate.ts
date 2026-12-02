// Факти містечка — лише з veon/client.json і audit/notes/site-content.md (таблиця будинків сайту).
export const PHONE_HREF = "tel:+380962588438";
export const PHONE_TEXT = "+380 96 258 84 38";
export const INSTAGRAM = "https://www.instagram.com/nauzlissi/";
export const FACEBOOK = "https://www.facebook.com/na.uzlissi/";
export const ADDRESS = "с. Іванковичі, вул. Зоряна";
export const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Іванковичі, вул. Зоряна");
export const FUTURE_NOTE = "Розділ у розробці";
export const PRICE_NOTE = "* в еквіваленті за курсом продажу долара США до гривні";
export const PRICE_ASK = "Ціну уточнюйте у відділі продажу";

export type Lot = {
  n: number;
  kind: "house" | "plot";
  status: "free" | "sold";
  area?: number;          // корисна площа, м²
  extra?: number;         // гараж, балкони, тераси, м²
  plot?: string;          // ділянка, сот.
  plotNote?: string;
  price?: string;         // «315 000 $*»
  stage?: string;         // стан робіт
};

export const LOTS: Lot[] = [
  { n: 1, kind: "plot", status: "free", plot: "16", plotNote: "під будівництво житлового будинку" },
  { n: 2, kind: "plot", status: "sold" },
  { n: 3, kind: "house", status: "free", area: 286, extra: 76, plot: "18,22", stage: "Виконуються чистові оздоблювальні роботи" },
  { n: 4, kind: "house", status: "free", area: 270, extra: 95, plot: "19,59", price: "315 000" },
  { n: 5, kind: "house", status: "free", area: 271, extra: 87, plot: "18,10", price: "305 000" },
  { n: 6, kind: "house", status: "sold" },
  { n: 7, kind: "house", status: "sold" },
  { n: 8, kind: "house", status: "sold" },
  { n: 9, kind: "house", status: "free", area: 295, extra: 77, plot: "19,13", price: "325 000" },
  { n: 10, kind: "house", status: "free", area: 269, extra: 97, plot: "17,5", price: "357 000" },
  { n: 11, kind: "house", status: "free", area: 287, extra: 73, plot: "16,39", price: "341 000" },
  { n: 12, kind: "house", status: "sold" },
];

export const lotName = (l: Lot) => (l.kind === "plot" ? `Ділянка №${l.n}` : `Будинок №${l.n}`);
export const FREE = LOTS.filter((l) => l.status === "free");
export const SOLD = LOTS.filter((l) => l.status === "sold");
