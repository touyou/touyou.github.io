/**
 * LP に載せる架空のトレカ「スターライト・クロニクル」。
 * 実在するカードゲームの名前・画像は権利の都合で使えないので、ページに描くカードはすべてこれにする。
 * 名前・番号・絵柄は、アプリの画面写真に写っているサンプルのカードに合わせてある。
 */
export type Rarity = "SEC" | "SR" | "R" | "C";
export type CardSymbol = "snow" | "sparkle" | "bolt" | "moon" | "flame" | "drop" | "leaf" | "star" | "sun";

export type SampleCardData = {
  number: string;
  name: string;
  rarity: Rarity;
  symbol: CardSymbol;
  /** 絵柄の地（上 → 下） */
  art: [string, string];
};

const card = (no: number, name: string, rarity: Rarity, symbol: CardSymbol, art: [string, string]): SampleCardData => ({
  number: `SC01-${String(no).padStart(3, "0")}`,
  name,
  rarity,
  symbol,
  art,
});

export const SAMPLE_CARDS = [
  card(1, "時計塔のベル", "SR", "snow", ["#56618F", "#B4D3F0"]),
  card(2, "風渡りのシオン", "C", "sparkle", ["#6B3F8E", "#E58FC4"]),
  card(3, "琥珀のルカ", "R", "bolt", ["#4A514C", "#F0D84E"]),
  card(4, "夜明けのミナ", "C", "moon", ["#3A2F8F", "#B98AE8"]),
  card(5, "花冠のノア", "R", "flame", ["#7A2E3E", "#F2A65A"]),
  card(6, "森番のカイ", "C", "drop", ["#1F6FB5", "#5CCBEE"]),
  card(7, "灯火のレイ", "C", "leaf", ["#1F6650", "#93D6A0"]),
  card(8, "星詠みのユナ", "SEC", "star", ["#2B2A6E", "#F3B6D6"]),
  card(9, "白銀のセナ", "C", "snow", ["#3F6A8C", "#CFE6EE"]),
  card(10, "雷鳴のリオ", "SR", "leaf", ["#1E7A3A", "#BFE36B"]),
  card(11, "深海のハル", "C", "sun", ["#6E5A12", "#F0CE4A"]),
  card(12, "雪原のナギ", "C", "sparkle", ["#8E2F7E", "#F39AC9"]),
] as const satisfies readonly SampleCardData[];

/** 番号（1 始まり）で 1 枚を取り出す */
export function sampleCard(no: number): SampleCardData {
  return SAMPLE_CARDS[no - 1];
}
