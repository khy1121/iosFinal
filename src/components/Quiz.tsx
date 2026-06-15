import { useEffect, useState } from "react";
import type { AnswerRecord, Question } from "../types";
import { OPTION_KEYS } from "../utils";

interface Props {
  title: string;
  questions: Question[];
  onFinish: (records: AnswerRecord[]) => void;
  onQuit: () => void;
}

export default function Quiz({ title, questions, onFinish, onQuit }: Props) {
  const [index, setIndex] = useState(0);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const q = questions[index];
  const total = questions.length;
  const isLast = index === total - 1;
  const answered = selected !== null;
  const correctCount = records.filter((r) => r.correct).length;

  const choose = (i: number) => {
    if (answered) return;
    setSelected(i);
    setRecords((prev) => [
      ...prev,
      { questionId: q.id, selected: i, correct: i === q.answer },
    ]);
  };

  const next = () => {
    if (!answered) return;
    if (isLast) {
      onFinish([
        ...records,
      ]);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  };

  // Keyboard: 1-4 select, Enter/→ advance
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (["1", "2", "3", "4"].includes(e.key)) {
        const i = Number(e.key) - 1;
        if (i < q.options.length) choose(i);
      } else if (e.key === "Enter" || e.key === "ArrowRight") {
        next();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const progress = Math.round(((index + (answered ? 1 : 0)) / total) * 100);

  return (
    <div className="safe-x mx-auto flex min-h-full max-w-2xl flex-col px-4 py-6 sm:px-5">
      {/* Top bar */}
      <div className="safe-top mb-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <button
            className="text-sm text-slate-400 hover:text-slate-200"
            onClick={onQuit}
          >
            ← 나가기
          </button>
          <span className="truncate text-sm font-semibold text-slate-300">
            {title}
          </span>
          <span className="text-sm tabular-nums text-slate-400">
            {index + 1} / {total}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-2 text-right text-xs text-slate-500">
          정답 {correctCount} · 오답 {records.length - correctCount}
        </div>
      </div>

      {/* Question */}
      <div key={q.id} className="app-card animate-fade-up p-6">
        <div className="mb-2 text-xs font-medium text-sky-400/80">
          {q.source}
        </div>
        <h2 className="text-lg font-bold text-white">{q.prompt}</h2>
        {q.detail && (
          <p className="mt-2 rounded-lg bg-slate-900/50 p-3 text-sm leading-relaxed text-slate-300">
            {q.detail}
          </p>
        )}

        <div className="mt-5 flex flex-col gap-3">
          {q.options.map((opt, i) => {
            const isAnswer = i === q.answer;
            const isPicked = selected === i;
            let cls = "option";
            if (answered && isAnswer) cls += " is-correct";
            else if (answered && isPicked && !isAnswer) cls += " is-wrong";
            return (
              <button
                key={i}
                className={cls}
                disabled={answered}
                onClick={() => choose(i)}
              >
                <span className="option-key">{OPTION_KEYS[i]}</span>
                <span className="flex-1">{opt}</span>
                {answered && isAnswer && <span className="text-lg">✓</span>}
                {answered && isPicked && !isAnswer && (
                  <span className="text-lg">✕</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {answered && (
          <div className="animate-fade-up mt-5 rounded-xl border border-slate-600/40 bg-slate-900/60 p-4">
            <div
              className={`mb-1 text-sm font-bold ${
                selected === q.answer ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {selected === q.answer ? "정답입니다! 🎉" : "오답입니다"}
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              {q.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="safe-bottom sticky bottom-0 mt-6">
        <button
          className="btn btn-primary w-full !py-3.5 text-base"
          disabled={!answered}
          onClick={next}
        >
          {isLast ? "결과 보기" : "다음 문제"}{" "}
          {answered && <span aria-hidden>→</span>}
        </button>
      </div>
    </div>
  );
}
