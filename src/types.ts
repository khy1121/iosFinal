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

export type Screen = "home" | "quiz" | "result" | "study";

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
