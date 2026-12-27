import type { Rarity, SampleCardData } from "./sample-cards";

const RARITY_ORDER: Rarity[] = ["SEC", "SR", "R", "C"];

/** 所持枚数（cards と同じ並び）から、収集率・レアリティごとの内訳・足りないカードを出す */
export function summarize(cards: readonly SampleCardData[], counts: readonly number[]) {
  const missing = cards.filter((_, i) => counts[i] === 0);
  const owned = cards.length - missing.length;
  return {
    owned,
    total: cards.length,
    copies: counts.reduce((sum, count) => sum + count, 0),
    percent: missing.length === 0 ? 100 : Math.min(99, Math.round((owned / cards.length) * 100)),
    missing,
    rarities: RARITY_ORDER.map((rarity) => ({
      rarity,
      owned: cards.filter((card, i) => card.rarity === rarity && counts[i] > 0).length,
      total: cards.filter((card) => card.rarity === rarity).length,
    })).filter((r) => r.total > 0),
  };
}
