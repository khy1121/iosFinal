export interface Question {
  id: string;
  prompt: string;
  detail: string;
  source: string;
  options: string[];
  answer: number; // 0-based index
  explanation: string;
}

export interface Chapter {
  id: string; // "CH09"
  title: string;
  scope: string; // "직접 시험범위" | "기반 개념"
  summary: string[];
  questions: Question[];
}

export type Screen =
  | "home"
  | "quiz"
  | "result"
  | "study"
  | "shortanswer"
  | "exam"
  | "review";

export interface Summary {
  id: string; // "CH09" or guide title
  kind: "chapter" | "guide";
  title: string;
  scope: string; // "직접 시험범위" | "기반 개념" | ""
  markdown: string;
}

export interface AnswerRecord {
  questionId: string;
  selected: number;
  correct: boolean;
}

export interface ShortAnswerQuestion {
  id: string;
  chapter: string; // "CH09", "CH10", etc.
  section: string; // "A", "B", "C", "D", "E"
  title: string;   // 문제 제목
  source: string;  // 출처 슬라이드
  codeWithBlanks: string; // __________ 포함한 코드
  answers: string[]; // 빈칸 정답 목록 (순서대로)
  note?: string;   // 주의사항 (선택)
  hint?: string;   // 힌트 (선택)
}

export type ShortAnswerRecord = {
  questionId: string;
  inputs: string[];  // 사용자가 입력한 값들
  correct: boolean[];
  usedHint?: boolean; // 힌트를 사용했는지
};

// 단답형 문제 (한 단어/용어 답)
export interface ShortTextQuestion {
  id: string;
  chapter: string;  // "CH09" 등
  prompt: string;   // 질문
  answers: string[]; // 허용 정답들 (대소문자 무시, 하나만 맞으면 정답)
  hint?: string;
}

// 실전 시험: 세 유형을 하나의 흐름으로 다루기 위한 통합 항목
export type ExamItem =
  | { kind: "mc"; data: Question }            // 객관식
  | { kind: "short"; data: ShortTextQuestion } // 단답형
  | { kind: "blank"; data: ShortAnswerQuestion }; // 서술형(빈칸)

export interface ExamRecord {
  itemId: string;
  kind: ExamItem["kind"];
  correct: boolean;       // 전체 정답 여부 (빈칸은 모두 맞아야 true)
  usedHint?: boolean;
}

// ===== 후기 기반 실전 (시험 후기로 재구성한 코드 위주 실전) =====

// 객관식 개념/코딩 문제 (4지선다, 정답 1개)
export interface ReviewMcQuestion {
  id: string;
  chapter: string;       // "CH09" 등
  category: "concept" | "coding"; // 개념 / 코딩
  prompt: string;
  code?: string;         // 코딩 문제일 때 보여줄 코드 스니펫(선택)
  options: string[];     // 보기 4개
  answer: number;        // 0-based 정답 인덱스
  explanation: string;
}

// 단답형 "보기 중 고르기" — 공용 키워드 풀에서 보기를 추출.
// 정답은 키워드(한 단어/식별자)이며, pool에 없으면 자동으로 후보에 추가됨.
export interface ReviewPickQuestion {
  id: string;
  chapter: string;       // "CH09" 등
  prompt: string;        // 질문
  code?: string;         // 코드 스니펫(선택, __ 자리 등)
  answer: string;        // 정답 키워드 (pool 항목과 일치)
  explanation: string;
}

// 후기 기반 실전: 통합 항목
export type ReviewItem =
  | { kind: "mc"; data: ReviewMcQuestion }
  | { kind: "pick"; data: ReviewPickQuestion; options: string[] }; // options는 매 생성 시 풀에서 추출

export interface ReviewRecord {
  itemId: string;
  kind: ReviewItem["kind"];
  correct: boolean;
}
