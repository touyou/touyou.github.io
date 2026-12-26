/** CVSS v3.1 の基本値。機密性・完全性・可用性への影響は「高」、攻撃条件の複雑さは「低」、スコープは「変更なし」に固定する */
export type CvssInput = {
  /** 攻撃元区分 */
  vector: "network" | "local";
  /** 必要な特権レベル */
  privileges: "none" | "high";
  /** ユーザ関与レベル */
  interaction: "none" | "required";
};

export type Severity = "critical" | "high" | "medium" | "low";

const VECTOR = { network: 0.85, local: 0.55 };
const PRIVILEGES = { none: 0.85, high: 0.27 };
const INTERACTION = { none: 0.85, required: 0.62 };
const LOW_COMPLEXITY = 0.77;
const HIGH_IMPACT = 0.56;

/** 仕様書の Roundup。浮動小数の誤差で 1 段上がらないよう、整数に直してから切り上げる */
function roundup(value: number): number {
  const scaled = Math.round(value * 100000);
  return scaled % 10000 === 0 ? scaled / 100000 : (Math.floor(scaled / 10000) + 1) / 10;
}

export function baseScore({ vector, privileges, interaction }: CvssInput): number {
  const impact = 6.42 * (1 - (1 - HIGH_IMPACT) ** 3);
  const exploitability = 8.22 * VECTOR[vector] * LOW_COMPLEXITY * PRIVILEGES[privileges] * INTERACTION[interaction];
  return roundup(Math.min(impact + exploitability, 10));
}

export function severityOf(score: number): Severity {
  if (score >= 9) return "critical";
  if (score >= 7) return "high";
  if (score >= 4) return "medium";
  return "low";
}

/** 期限のルールの初期値。公開日から数える日数 */
export const DEADLINE_DAYS: Record<Severity, number> = { critical: 7, high: 14, medium: 30, low: 90 };
