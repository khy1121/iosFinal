import { useMemo } from "react";
import type { QuizConfig } from "../App";
import { chapters, allQuestions, totalQuestionCount } from "../data";
import { useLocalStorage } from "../useLocalStorage";

interface Props {
  onStart: (config: QuizConfig) => void;
  bestScores: Record<string, number>;
  onStudy: () => void;
  onShortAnswer: () => void;
  onExam: () => void;
  onReview: () => void;
}

const EXAM_SCOPE = "직접 시험범위";

export default function Home({
  onStart,
  bestScores,
  onStudy,
  onShortAnswer,
  onExam,
  onReview,
}: Props) {
  const [shuffleQ, setShuffleQ] = useLocalStorage("ios-quiz/shuffleQ", true);
  const [shuffleO, setShuffleO] = useLocalStorage("ios-quiz/shuffleO", true);

  const examChapters = useMemo(
    () => chapters.filter((c) => c.scope === EXAM_SCOPE),
    []
  );
  const baseChapters = useMemo(
    () => chapters.filter((c) => c.scope !== EXAM_SCOPE),
    []
  );

  const start = (title: string, questions: typeof allQuestions) =>
    onStart({
      title,
      questions,
      shuffleQuestions: shuffleQ,
      shuffleOptions: shuffleO,
    });

  const examQuestions = examChapters.flatMap((c) => c.questions);
  const baseQuestions = baseChapters.flatMap((c) => c.questions);

  return (
    <div className="safe-x safe-top mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-14">
      {/* Hero */}
      <header className="mb-10 text-center animate-fade-up">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 text-xs font-semibold text-sky-300">
          🍏 iOS Programming · 시험 대비
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          iOS 객관식 퀴즈
        </h1>
        <p className="mt-3 text-slate-400">
          CH01~CH14 · 총{" "}
          <span className="font-semibold text-sky-300">
            {totalQuestionCount}
          </span>
          문제로 실전처럼 연습하세요.
        </p>
      </header>

      {/* Settings */}
      <div className="app-card mb-8 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between animate-fade-up">
        <div className="flex flex-wrap gap-3">
          <Toggle
            label="문제 순서 섞기"
            checked={shuffleQ}
            onChange={setShuffleQ}
          />
          <Toggle
            label="보기 순서 섞기"
            checked={shuffleO}
            onChange={setShuffleO}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-ghost" onClick={onStudy}>
            📖 요약 노트
          </button>
          <button className="btn btn-ghost" onClick={onShortAnswer}>
            ✏️ 서술형 연습
          </button>
          <button className="btn btn-primary" onClick={onExam}>
            🎯 실전 풀기
          </button>
          <button className="btn btn-primary" onClick={onReview}>
            📋 후기 기반 실전
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => start("전체 문제", allQuestions)}
          >
            전체 풀기 ({totalQuestionCount})
          </button>
        </div>
      </div>

      {/* Quick scope cards */}
      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        <ScopeCard
          tone="exam"
          title="직접 시험범위"
          desc="CH09~CH14 · TableView부터 SwiftUI+Firebase까지"
          count={examQuestions.length}
          best={bestScores["직접 시험범위 모음"]}
          onClick={() => start("직접 시험범위 모음", examQuestions)}
        />
        <ScopeCard
          tone="base"
          title="기반 개념"
          desc="CH01~CH07 · Swift 문법부터 Thread/WebService까지"
          count={baseQuestions.length}
          best={bestScores["기반 개념 모음"]}
          onClick={() => start("기반 개념 모음", baseQuestions)}
        />
      </div>

      {/* Chapters by scope */}
      <ChapterSection
        heading="직접 시험범위"
        badge="exam"
        chapters={examChapters}
        bestScores={bestScores}
        onPick={start}
      />
      <ChapterSection
        heading="기반 개념"
        badge="base"
        chapters={baseChapters}
        bestScores={bestScores}
        onPick={start}
      />

      <footer className="mt-12 text-center text-xs text-slate-500">
        성적은 브라우저에 자동 저장됩니다 · 출제 근거(슬라이드 출처) 포함
      </footer>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`btn ${checked ? "btn-primary" : "btn-ghost"} !px-4 !py-2 text-sm`}
    >
      <span className="text-base leading-none">{checked ? "✓" : "○"}</span>
      {label}
    </button>
  );
}

function ScopeCard({
  tone,
  title,
  desc,
  count,
  best,
  onClick,
}: {
  tone: "exam" | "base";
  title: string;
  desc: string;
  count: number;
  best?: number;
  onClick: () => void;
}) {
  return (
    <button className="chapter-card p-6 text-left" onClick={onClick}>
      <div className="flex items-center justify-between">
        <span className={`scope-badge ${tone === "exam" ? "is-exam" : "is-base"}`}>
          {tone === "exam" ? "⭐ 최우선" : "📘 기반"}
        </span>
        {best != null && (
          <span className="text-xs text-slate-400">최고 {best}%</span>
        )}
      </div>
      <h3 className="mt-3 text-xl font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-slate-400">{desc}</p>
      <p className="mt-4 text-sm font-semibold text-sky-300">
        {count}문제 시작 →
      </p>
    </button>
  );
}

function ChapterSection({
  heading,
  badge,
  chapters,
  bestScores,
  onPick,
}: {
  heading: string;
  badge: "exam" | "base";
  chapters: typeof import("../data").chapters;
  bestScores: Record<string, number>;
  onPick: (title: string, questions: typeof allQuestions) => void;
}) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
        <span className={`scope-badge ${badge === "exam" ? "is-exam" : "is-base"}`}>
          {heading}
        </span>
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {chapters.map((c) => {
          const title = `${c.id} ${c.title.split(" / ")[0]}`;
          const best = bestScores[title];
          return (
            <button
              key={c.id}
              className="chapter-card flex flex-col p-5 text-left"
              onClick={() => onPick(title, c.questions)}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-sky-300">{c.id}</span>
                {best != null && (
                  <span className="text-xs text-slate-400">최고 {best}%</span>
                )}
              </div>
              <h3 className="mt-2 line-clamp-2 text-base font-semibold text-white">
                {c.title}
              </h3>
              <p className="mt-auto pt-4 text-sm text-slate-400">
                {c.questions.length}문제
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
