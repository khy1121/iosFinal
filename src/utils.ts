import type { ExamItem, Question, ReviewItem } from "./types";
import { chapters } from "./data";
import { shortAnswerQuestions } from "./data/shortAnswerData";
import { shortTextQuestions } from "./data/shortTextData";
import {
  reviewKeywordPool,
  reviewMcQuestions,
  reviewPickQuestions,
} from "./data/reviewExamData";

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

// "직접 시험범위" 챕터 id 모음 (CH09~CH14)
const EXAM_CHAPTER_IDS = chapters
  .filter((c) => c.scope === "직접 시험범위")
  .map((c) => c.id);

/**
 * 실전 시험 문제 묶음 생성.
 * 직접 시험범위(CH09~14) 안에서 객관식·단답형·서술형(빈칸)을 섞어
 * 매번 랜덤으로 total개 출제한다. 문제별 보기도 섞는다.
 */
export function buildExam(total = 22): ExamItem[] {
  // 직접 시험범위 객관식
  const mcPool: ExamItem[] = chapters
    .filter((c) => EXAM_CHAPTER_IDS.includes(c.id))
    .flatMap((c) => c.questions)
    .map((q) => ({ kind: "mc" as const, data: shuffleOptions(q) }));

  // 단답형 (전부 직접 시험범위 용어)
  const shortPool: ExamItem[] = shortTextQuestions.map((q) => ({
    kind: "short" as const,
    data: q,
  }));

  // 서술형 빈칸 — 섹션 E(기반 코드) 제외, 직접 시험범위만
  const blankPool: ExamItem[] = shortAnswerQuestions
    .filter((q) => q.section !== "E")
    .map((q) => ({ kind: "blank" as const, data: q }));

  // 유형별 목표 비중: 객관식 ~50%, 단답형 ~25%, 서술형 ~25%
  const mcTarget = Math.round(total * 0.5);
  const shortTarget = Math.round(total * 0.25);
  const blankTarget = total - mcTarget - shortTarget;

  const pick = (pool: ExamItem[], n: number) =>
    shuffle(pool).slice(0, Math.min(n, pool.length));

  let selected = [
    ...pick(mcPool, mcTarget),
    ...pick(shortPool, shortTarget),
    ...pick(blankPool, blankTarget),
  ];

  // 부족분은 남은 객관식으로 보충
  if (selected.length < total) {
    const usedIds = new Set(selected.map((it) => it.data.id));
    const filler = shuffle(
      [...mcPool, ...shortPool, ...blankPool].filter(
        (it) => !usedIds.has(it.data.id)
      )
    ).slice(0, total - selected.length);
    selected = [...selected, ...filler];
  }

  return shuffle(selected);
}

/** 단답형/빈칸 정답 비교 (공백·대소문자 무시) */
export function matchAnswer(input: string, answer: string): boolean {
  return input.trim().toLowerCase() === answer.trim().toLowerCase();
}

/**
 * pick 문제의 보기 풀 생성.
 * 공용 키워드 풀에서 정답을 제외한 후보를 섞어 (poolSize-1)개를 뽑고,
 * 정답을 더한 뒤 다시 섞어 반환한다. 정답이 풀에 없어도 항상 포함된다.
 */
function buildPickOptions(answer: string, poolSize = 20): string[] {
  const distractors = shuffle(
    reviewKeywordPool.filter((k) => k !== answer)
  ).slice(0, Math.max(0, poolSize - 1));
  return shuffle([answer, ...distractors]);
}

/**
 * 후기 기반 실전 문제 묶음 생성.
 * 코드 위주: 객관식(4지선다) + 단답형(보기 중 고르기)을 섞어 total개 출제.
 * 객관식 ~5문제(개념/코딩 혼합), 나머지는 pick(보기 중 고르기).
 * pick 보기는 매 생성마다 공용 키워드 풀에서 약 20개를 랜덤 추출한다.
 */
export function buildReviewExam(total = 22, optionPoolSize = 20): ReviewItem[] {
  const mcTarget = Math.min(5, total, reviewMcQuestions.length);
  const pickTarget = total - mcTarget;

  const mcItems: ReviewItem[] = shuffle(reviewMcQuestions)
    .slice(0, mcTarget)
    .map((q) => ({
      kind: "mc" as const,
      // 보기 순서도 섞되 정답 인덱스를 보존
      data: shuffleReviewMc(q),
    }));

  const pickItems: ReviewItem[] = shuffle(reviewPickQuestions)
    .slice(0, Math.min(pickTarget, reviewPickQuestions.length))
    .map((q) => ({
      kind: "pick" as const,
      data: q,
      options: buildPickOptions(q.answer, optionPoolSize),
    }));

  return shuffle([...mcItems, ...pickItems]);
}

/** ReviewMcQuestion의 보기를 섞되 answer 인덱스를 보존 */
function shuffleReviewMc<
  T extends { options: string[]; answer: number }
>(q: T): T {
  const indices = shuffle(q.options.map((_, i) => i));
  const options = indices.map((i) => q.options[i]);
  const answer = indices.indexOf(q.answer);
  return { ...q, options, answer };
}

