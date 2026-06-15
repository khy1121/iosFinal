import raw from "./questions.json";
import type { Chapter } from "../types";

export const chapters = raw as Chapter[];

export const allQuestions = chapters.flatMap((c) => c.questions);

export const chapterById = (id: string) =>
  chapters.find((c) => c.id === id);

export const totalQuestionCount = allQuestions.length;
