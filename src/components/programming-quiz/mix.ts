import { CATEGORY_IDS, type CategoryId } from "./quiz-ui";

export const QUESTIONS_PER_GAME = 10;

/** アプリの QuizData.questions(for:) と同じ決め方で、1 回分の問題がどのジャンルから出るかを返す */
export function mix(selected: CategoryId[], pool: Record<CategoryId, number>, random: () => number = Math.random): CategoryId[] {
  const left = { ...pool };
  const ids = CATEGORY_IDS.filter((id) => selected.includes(id));
  const picked: CategoryId[] = [];
  while (picked.length < QUESTIONS_PER_GAME && ids.some((id) => left[id] > 0)) {
    for (const id of ids) {
      if (left[id] === 0 || picked.length === QUESTIONS_PER_GAME) continue;
      left[id] -= 1;
      picked.push(id);
    }
  }
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  return picked;
}
