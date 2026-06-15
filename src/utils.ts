import type { Question } from "./types";

/** Fisher-Yates shuffle (returns a new array). */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Returns a copy of the question with its options shuffled, keeping the
 * `answer` index pointing at the correct option.
 */
export function shuffleOptions(q: Question): Question {
  const indices = shuffle(q.options.map((_, i) => i));
  const options = indices.map((i) => q.options[i]);
  const answer = indices.indexOf(q.answer);
  return { ...q, options, answer };
}

export const OPTION_KEYS = ["A", "B", "C", "D", "E"];
