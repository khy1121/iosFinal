import { useState, useEffect, useCallback } from "react";
import type { ReviewItem, ReviewRecord } from "../types";
import { buildReviewExam, matchAnswer, OPTION_KEYS } from "../utils";
import { reviewTotalCount } from "../data/reviewExamData";

interface Props {
  onHome: () => void;
}

type Phase = "intro" | "exam" | "result";

// 한 ReviewItem이 정답인지 판정
function gradeItem(item: ReviewItem, selectedValue: string | null): boolean {
  if (selectedValue == null) return false;
  if (item.kind === "mc") {
    const idx = item.data.options.indexOf(selectedValue);
    return idx === item.data.answer;
  }
  // pick — 선택한 보기 값이 정답 키워드와 일치
  return matchAnswer(selectedValue, item.data.answer);
}

const TYPE_LABEL: Record<ReviewItem["kind"], string> = {
  mc: "객관식",
  pick: "보기 고르기",
};

const COUNT_OPTIONS = [20, 22, 25];

export default function ReviewExam({ onHome }: Props) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [records, setRecords] = useState<ReviewRecord[]>([]);

  const current = items[currentIdx] ?? null;

  // 문제 바뀔 때 상태 초기화
  useEffect(() => {
    setSelected(null);
    setSubmitted(false);
  }, [currentIdx]);

  const startExam = useCallback((count: number) => {
    setItems(buildReviewExam(count));
    setCurrentIdx(0);
    setRecords([]);
    setSelected(null);
    setSubmitted(false);
    setPhase("exam");
  }, []);

  const handleSelect = (value: string) => {
    if (submitted) return;
    setSelected(value);
  };

  const handleSubmit = () => {
    if (!current || submitted || selected == null) return;
    const correct = gradeItem(current, selected);
    setRecords((prev) => [
      ...prev,
      { itemId: current.data.id, kind: current.kind, correct },
    ]);
    setSubmitted(true);
  };

  const goNext = () => {
    if (currentIdx + 1 >= items.length) {
      setPhase("result");
    } else {
      setCurrentIdx((i) => i + 1);
    }
  };

  const progress = items.length > 0 ? (currentIdx / items.length) * 100 : 0;

  // ===== 결과 화면 =====
  if (phase === "result") {
    const total = records.length;
    const correctCount = records.filter((r) => r.correct).length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    const byKind = (kind: ReviewItem["kind"]) => {
      const list = records.filter((r) => r.kind === kind);
      return { total: list.length, ok: list.filter((r) => r.correct).length };
    };
    const mcStat = byKind("mc");
    const pickStat = byKind("pick");

    return (
      <div className="safe-x safe-top mx-auto max-w-2xl px-4 py-8 sm:py-14">
        <div className="app-card p-8 text-center animate-pop">
          <div className="text-5xl mb-4">
            {pct >= 80 ? "🏆" : pct >= 50 ? "📝" : "💪"}
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            후기 기반 실전 완료!
          </h2>
          <p className="text-slate-400 mb-6">
            {total}문제 중{" "}
            <span className="text-sky-300 font-semibold">
              {correctCount}개 정답
            </span>
          </p>

          {/* 원형 진행률 */}
          <div className="flex justify-center mb-8">
            <div className="relative inline-flex items-center justify-center">
              <svg width="120" height="120" className="-rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="rgba(148,163,184,0.18)"
                  strokeWidth="10"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke={
                    pct >= 80 ? "#22c55e" : pct >= 50 ? "#38bdf8" : "#ef4444"
                  }
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - pct / 100)}`}
                  style={{ transition: "stroke-dashoffset 0.8s ease" }}
                />
              </svg>
              <span className="absolute text-2xl font-bold text-white">
                {pct}%
              </span>
            </div>
          </div>

          {/* 유형별 통계 */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {(
              [
                ["객관식", mcStat],
                ["보기 고르기", pickStat],
              ] as const
            ).map(([label, stat]) => (
              <div key={label} className="app-card p-3">
                <p className="text-xs text-slate-400 mb-1">{label}</p>
                <p className="text-lg font-bold text-white">
                  {stat.ok}
                  <span className="text-sm text-slate-500"> / {stat.total}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button className="btn btn-ghost" onClick={onHome}>
              ← 홈으로
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => {
                setPhase("intro");
                setRecords([]);
              }}
            >
              설정 변경
            </button>
            <button
              className="btn btn-primary"
              onClick={() => startExam(items.length)}
            >
              새 시험 풀기
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ===== 시작 화면 =====
  if (phase === "intro") {
    return (
      <div className="safe-x safe-top mx-auto max-w-2xl px-4 py-8 sm:py-14">
        <div className="mb-6 flex items-center gap-3 animate-fade-up">
          <button className="btn btn-ghost !px-3 !py-2 text-sm" onClick={onHome}>
            ← 나가기
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">📋 후기 기반 실전</h1>
            <p className="text-xs text-slate-400">
              시험 후기로 재구성한 코드 위주 실전 문제
            </p>
          </div>
        </div>

        <div className="app-card p-6 animate-fade-up mb-6">
          <h2 className="text-lg font-bold text-white mb-3">시험 구성</h2>
          <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
            <li>
              객관식 <span className="text-sky-300 font-semibold">~5문제</span>{" "}
              (개념 + 코딩) · 4지선다
            </li>
            <li>
              나머지는{" "}
              <span className="text-sky-300 font-semibold">보기 고르기</span> —
              키워드 약 20개 중에서 정답 선택
            </li>
            <li>
              보기 풀은 매번{" "}
              <span className="text-sky-300 font-semibold">랜덤</span>으로 달라짐
            </li>
            <li>
              거의 <span className="text-sky-300 font-semibold">코드 위주</span>{" "}
              · 문제은행 {reviewTotalCount}문제에서 출제
            </li>
          </ul>
        </div>

        <h2 className="mb-3 text-sm font-semibold text-slate-400 animate-fade-up">
          문제 수 선택
        </h2>
        <div className="grid gap-4 sm:grid-cols-3 animate-fade-up">
          {COUNT_OPTIONS.map((count) => (
            <button
              key={count}
              className="chapter-card p-6 text-center"
              onClick={() => startExam(count)}
            >
              <p className="text-3xl font-extrabold text-white">{count}</p>
              <p className="mt-1 text-sm text-slate-400">문제</p>
              <p className="mt-3 text-sm font-semibold text-sky-300">시작 →</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // ===== 시험 진행 화면 =====
  if (!current) return null;

  const isCorrectNow = submitted && gradeItem(current, selected);

  return (
    <div className="safe-x safe-top mx-auto max-w-2xl px-4 py-6 sm:py-10">
      {/* 상단 바 */}
      <div className="mb-5 flex items-center justify-between animate-fade-up">
        <button
          className="btn btn-ghost !px-3 !py-2 text-sm"
          onClick={() => setPhase("intro")}
        >
          ← 나가기
        </button>
        <span className="text-sm text-slate-400">
          {currentIdx + 1} / {items.length}
        </span>
      </div>

      {/* 진행 바 */}
      <div className="progress-track mb-6 animate-fade-up">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* 문제 카드 */}
      <div className="app-card p-6 animate-fade-up">
        {/* 메타 */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="scope-badge is-exam">
            {TYPE_LABEL[current.kind]}
          </span>
          <span className="scope-badge is-base">{current.data.chapter}</span>
          {current.kind === "mc" && (
            <span className="text-xs text-slate-500">
              {current.data.category === "concept" ? "개념" : "코딩"}
            </span>
          )}
        </div>

        {/* 질문 */}
        <h2 className="text-lg font-bold text-white mb-3">
          {current.data.prompt}
        </h2>

        {/* 코드 스니펫 (있으면) */}
        {current.data.code && (
          <div className="mb-4 rounded-xl bg-[#0a0f1d] border border-slate-700/50 p-4 font-mono text-sm leading-relaxed overflow-x-auto">
            <pre className="whitespace-pre-wrap break-words text-slate-200">
              {current.data.code}
            </pre>
          </div>
        )}

        {/* ===== 객관식 (4지선다) ===== */}
        {current.kind === "mc" && (
          <div className="space-y-2 mt-4">
            {current.data.options.map((opt, i) => {
              const isSelected = selected === opt;
              const isAnswer = i === current.data.answer;
              let cls = "option";
              if (submitted) {
                if (isAnswer) cls += " is-correct";
                else if (isSelected) cls += " is-wrong";
              } else if (isSelected) {
                cls += " !border-sky-400 !bg-sky-400/10";
              }
              return (
                <button
                  key={i}
                  className={cls}
                  onClick={() => handleSelect(opt)}
                  disabled={submitted}
                >
                  <span className="option-key">{OPTION_KEYS[i]}</span>
                  <span className="option-text">{opt}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* ===== 보기 고르기 (키워드 풀) ===== */}
        {current.kind === "pick" && (
          <div className="mt-4 flex flex-wrap gap-2">
            {current.options.map((opt) => {
              const isSelected = selected === opt;
              const isAnswer = matchAnswer(opt, current.data.answer);
              let cls =
                "rounded-lg border px-3 py-2 text-sm font-mono transition-colors";
              if (submitted) {
                if (isAnswer)
                  cls +=
                    " border-emerald-400 text-emerald-300 bg-emerald-400/10";
                else if (isSelected)
                  cls += " border-rose-400 text-rose-300 bg-rose-400/10";
                else cls += " border-slate-700/50 text-slate-500";
              } else if (isSelected) {
                cls += " border-sky-400 text-sky-200 bg-sky-400/10";
              } else {
                cls +=
                  " border-slate-600 text-slate-300 hover:border-sky-400/60 hover:text-sky-200";
              }
              return (
                <button
                  key={opt}
                  className={cls}
                  onClick={() => handleSelect(opt)}
                  disabled={submitted}
                  type="button"
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {/* 제출 후 결과/해설 */}
        {submitted && (
          <div className="mt-4 rounded-lg p-3 text-sm border border-slate-700/50 animate-fade-up">
            {isCorrectNow ? (
              <p className="text-emerald-400 font-semibold mb-1">🎉 정답!</p>
            ) : (
              <p className="text-rose-300 mb-1">
                <span className="text-rose-400 font-semibold">오답 </span>·
                정답:{" "}
                <code className="text-emerald-300">
                  {current.kind === "mc"
                    ? current.data.options[current.data.answer]
                    : current.data.answer}
                </code>
              </p>
            )}
            {current.data.explanation && (
              <p className="text-slate-300">
                <span className="font-semibold text-sky-300">해설 </span>
                {current.data.explanation}
              </p>
            )}
          </div>
        )}

        {/* 액션 버튼 */}
        <div className="mt-5 flex gap-3">
          {!submitted ? (
            <button
              className="btn btn-primary flex-1"
              onClick={handleSubmit}
              disabled={selected == null}
            >
              제출하기
            </button>
          ) : (
            <button className="btn btn-primary flex-1" onClick={goNext}>
              {currentIdx + 1 >= items.length ? "결과 보기" : "다음 문제 →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
