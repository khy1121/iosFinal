import { useMemo } from "react";
import type { FinishedQuiz } from "../App";
import type { Question } from "../types";
import { OPTION_KEYS } from "../utils";

interface Props {
  data: FinishedQuiz;
  onHome: () => void;
  onRetryAll: () => void;
  onRetryWrong: (wrong: Question[]) => void;
}

export default function Result({
  data,
  onHome,
  onRetryAll,
  onRetryWrong,
}: Props) {
  const { records, questions, title } = data;
  const correct = records.filter((r) => r.correct).length;
  const total = records.length;
  const pct = Math.round((correct / total) * 100);

  const byId = useMemo(
    () => new Map(questions.map((q) => [q.id, q])),
    [questions]
  );
  const wrong = records
    .filter((r) => !r.correct)
    .map((r) => ({ q: byId.get(r.questionId)!, selected: r.selected }))
    .filter((x) => x.q);

  const verdict =
    pct >= 90
      ? { msg: "완벽해요! 시험 준비 끝 🏆", tone: "text-amber-300" }
      : pct >= 70
        ? { msg: "좋아요! 오답만 다지면 됩니다 💪", tone: "text-emerald-300" }
        : pct >= 50
          ? { msg: "절반은 넘었어요. 복습 고고 📚", tone: "text-sky-300" }
          : { msg: "기초부터 다시! 할 수 있어요 🔥", tone: "text-rose-300" };

  const circumference = 2 * Math.PI * 52;

  return (
    <div className="safe-x safe-top safe-bottom mx-auto max-w-2xl px-4 py-8 sm:px-5 sm:py-10">
      <div className="app-card animate-pop p-8 text-center">
        <p className="text-sm font-medium text-slate-400">{title}</p>

        <div className="relative mx-auto my-6 h-36 w-36">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="rgba(148,163,184,0.18)"
              strokeWidth="12"
            />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="url(#grad)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - pct / 100)}
              style={{ transition: "stroke-dashoffset 0.8s ease" }}
            />
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0ea5e9" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold text-white">{pct}%</span>
            <span className="text-xs text-slate-400">
              {correct} / {total}
            </span>
          </div>
        </div>

        <p className={`text-lg font-bold ${verdict.tone}`}>{verdict.msg}</p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {wrong.length > 0 && (
            <button
              className="btn btn-primary flex-1 !py-3"
              onClick={() => onRetryWrong(wrong.map((w) => w.q))}
            >
              오답만 복습 ({wrong.length})
            </button>
          )}
          <button className="btn btn-ghost flex-1 !py-3" onClick={onRetryAll}>
            전체 다시 풀기
          </button>
          <button className="btn btn-ghost flex-1 !py-3" onClick={onHome}>
            홈으로
          </button>
        </div>
      </div>

      {/* Wrong-answer review */}
      {wrong.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-bold text-white">
            오답 노트{" "}
            <span className="text-sm font-normal text-slate-400">
              ({wrong.length}문제)
            </span>
          </h2>
          <div className="flex flex-col gap-4">
            {wrong.map(({ q, selected }) => (
              <div key={q.id} className="app-card p-5">
                <div className="mb-1 text-xs font-medium text-sky-400/80">
                  {q.source}
                </div>
                <p className="font-semibold text-white">{q.detail || q.prompt}</p>
                <div className="mt-3 space-y-1.5 text-sm">
                  <p className="text-rose-300">
                    ✕ 내 답: {OPTION_KEYS[selected]}. {q.options[selected]}
                  </p>
                  <p className="text-emerald-300">
                    ✓ 정답: {OPTION_KEYS[q.answer]}. {q.options[q.answer]}
                  </p>
                </div>
                <p className="mt-3 rounded-lg bg-slate-900/50 p-3 text-sm leading-relaxed text-slate-300">
                  {q.explanation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
