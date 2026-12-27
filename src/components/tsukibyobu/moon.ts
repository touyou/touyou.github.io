/**
 * ほんとうの空の月。アプリの LunarPhase.swift / MoonName.swift / MoonNote.swift と同じ決め方で、
 * 角度は太陽と月の離角（0 が朔、180 が望）、呼び名は朔の日を 1 日目と数えた日付で決まる。
 */
const SYNODIC_MONTH = 29.530588853;
const DAY = 86_400_000;
export const TONIGHT_IMAGES = 30;

const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);

export function elongation(date: Date) {
  const t = (date.getTime() / DAY + 2_440_587.5 - 2_451_545) / 36_525;
  const d = 297.8501921 + 445_267.1114034 * t - 0.0018819 * t * t;
  const m = 357.5291092 + 35_999.0502909 * t - 0.0001536 * t * t;
  const mp = 134.9633964 + 477_198.8675055 * t + 0.0087414 * t * t;
  const e =
    d + 6.289 * sin(mp) - 2.1 * sin(m) + 1.274 * sin(2 * d - mp) + 0.658 * sin(2 * d) + 0.214 * sin(2 * mp) + 0.11 * sin(d);
  return ((e % 360) + 360) % 360;
}

function newMoonBefore(date: Date) {
  const degreesPerMs = 360 / SYNODIC_MONTH / DAY;
  let at = date.getTime() - elongation(date) / degreesPerMs;
  for (let i = 0; i < 4; i++) {
    let off = elongation(new Date(at));
    if (off > 180) off -= 360;
    at -= off / degreesPerMs;
  }
  return new Date(Math.min(at, date.getTime()));
}

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

export function lunarDay(date: Date) {
  const today = startOfDay(date);
  const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 0, 0, -1);
  return Math.round((today.getTime() - startOfDay(newMoonBefore(endOfDay)).getTime()) / DAY) + 1;
}

const NAMES: { until: number; name: string; note: string }[] = [
  { until: 1, name: "朔", note: "月が日と並んで姿を隠す夜。星がいちばん多く見えます。" },
  { until: 2, name: "二日月", note: "日の入りのあと、西の空にひととき細く光ります。" },
  { until: 3, name: "三日月", note: "夕方の西の空に、弓のように細く懸かります。" },
  { until: 6, name: "夕月", note: "宵のうちに西へ傾き、夜が更ける前に沈みます。" },
  { until: 8, name: "上弦", note: "右半分が光る半月。沈むとき弦が上を向きます。" },
  { until: 12, name: "十日夜", note: "満ちていく途中の、ふくらみはじめた月です。" },
  { until: 13, name: "十三夜", note: "満月の少し手前。昔から満月に次いで愛でられてきました。" },
  { until: 14, name: "小望月", note: "望月の前の晩の月。待宵とも呼びます。" },
  { until: 15, name: "望月", note: "夕方に東から昇り、夜通し空にある満月です。" },
  { until: 16, name: "十六夜", note: "望月よりためらうように、少し遅れて昇ります。" },
  { until: 17, name: "立待月", note: "立って待つうちに昇ってくる月です。" },
  { until: 18, name: "居待月", note: "座って待つほどに、昇りが遅くなった月です。" },
  { until: 19, name: "寝待月", note: "寝て待つほど遅く昇ります。臥待月とも。" },
  { until: 21, name: "更待月", note: "夜が更けてから、ようやく昇る月です。" },
  { until: 24, name: "下弦", note: "左半分が光る半月。夜半に昇り、明け方の空に残ります。" },
  { until: 28, name: "有明月", note: "夜明けの空に残る、細くなっていく月です。" },
  { until: Infinity, name: "晦", note: "明け方の東に細く見え、やがて朔へ還ります。" },
];

export function moonOf(date: Date) {
  const e = elongation(date);
  const day = lunarDay(date);
  const { name, note } = NAMES.find((n) => day <= n.until) ?? NAMES[NAMES.length - 1];
  return { name, note, age: (e / 360) * SYNODIC_MONTH, image: Math.round(e / (360 / TONIGHT_IMAGES)) % TONIGHT_IMAGES };
}
