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
  | "exam";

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
