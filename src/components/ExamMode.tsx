import { useState, useEffect, useRef, useCallback } from "react";
import type { ExamItem, ExamRecord } from "../types";
import { buildExam, matchAnswer, OPTION_KEYS } from "../utils";

interface Props {
  onHome: () => void;
}

type Phase = "intro" | "exam" | "result";

// 빈칸 개수 세기
function countBlanks(code: string): number {
  return (code.match(/_{2,}/g) ?? []).length;
}

// 빈칸을 segments로 분리
function parseSegments(
  code: string
): { text: string; isBlank: boolean; blankIndex: number }[] {
  const segments: { text: string; isBlank: boolean; blankIndex: number }[] = [];
  const parts = code.split(/(_{2,})/g);
  let blankIdx = 0;
  for (const part of parts) {
    if (/^_{2,}$/.test(part)) {
      segments.push({ text: part, isBlank: true, blankIndex: blankIdx++ });
    } else {
      segments.push({ text: part, isBlank: false, blankIndex: -1 });
    }
  }
  return segments;
}

// 한 ExamItem이 정답인지 판정
function gradeItem(item: ExamItem, answer: ExamAnswer): boolean {
  if (item.kind === "mc") {
    return answer.selected === item.data.answer;
  }
  if (item.kind === "short") {
    const input = answer.inputs[0] ?? "";
    return item.data.answers.some((a) => matchAnswer(input, a));
  }
  // blank — 모든 빈칸이 맞아야 정답
  return item.data.answers.every((ans, i) => matchAnswer(answer.inputs[i] ?? "", ans));
}

// 사용자 입력 상태 (유형 통합)
interface ExamAnswer {
  selected: number; // mc 선택 (-1 = 미선택)
  inputs: string[]; // short/blank 입력
}

const TYPE_LABEL: Record<ExamItem["kind"], string> = {
  mc: "객관식",
  short: "단답형",
  blank: "서술형",
};

const EXAM_COUNT_OPTIONS = [20, 22, 25];

export default function ExamMode({ onHome }: Props) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [items, setItems] = useState<ExamItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answer, setAnswer] = useState<ExamAnswer>({ selected: -1, inputs: [] });
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [records, setRecords] = useState<ExamRecord[]>([]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const current = items[currentIdx] ?? null;

  // 현재 문제에 맞춰 입력 상태 초기화
  useEffect(() => {
    if (!current) return;
    const blanks =
      current.kind === "blank"
        ? countBlanks(current.data.codeWithBlanks)
        : current.kind === "short"
        ? 1
        : 0;
    setAnswer({ selected: -1, inputs: Array(blanks).fill("") });
    setSubmitted(false);
    setShowHint(false);
    setUsedHint(false);
    inputRefs.current = Array(blanks).fill(null);
  }, [currentIdx, current]);

  // 입력 포커스
  useEffect(() => {
    if (!submitted && inputRefs.current[0]) {
      inputRefs.current[0]?.focus();
    }
  }, [currentIdx, submitted]);

  const startExam = useCallback((count: number) => {
    setItems(buildExam(count));
    setCurrentIdx(0);
    setRecords([]);
    setPhase("exam");
  }, []);

  const handleSelectMc = (idx: number) => {
    if (submitted) return;
    setAnswer((prev) => ({ ...prev, selected: idx }));
  };

  const handleInputChange = (idx: number, value: string) => {
    setAnswer((prev) => {
      const next = [...prev.inputs];
      next[idx] = value;
      return { ...prev, inputs: next };
    });
  };

  const blankCount = answer.inputs.length;

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    idx: number
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (idx < blankCount - 1) {
        inputRefs.current[idx + 1]?.focus();
      } else {
        handleSubmit();
      }
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const next = e.shiftKey ? idx - 1 : idx + 1;
      if (next >= 0 && next < blankCount) {
        inputRefs.current[next]?.focus();
      }
    }
  };

  const handleSubmit = () => {
    if (!current || submitted) return;
    const correct = gradeItem(current, answer);
    const record: ExamRecord = {
      itemId: current.data.id,
      kind: current.kind,
      correct,
      usedHint,
    };
    setRecords((prev) => [...prev, record]);
    setSubmitted(true);
  };

  const goNext = () => {
    if (currentIdx + 1 >= items.length) {
      setPhase("result");
    } else {
      setCurrentIdx((i) => i + 1);
    }
  };

  const handleToggleHint = () => {
    setShowHint((prev) => {
      const next = !prev;
      if (next) setUsedHint(true);
      return next;
    });
  };

  // 현재 문제에 힌트가 있는지
  const currentHint =
    current?.kind === "short"
      ? current.data.hint
      : current?.kind === "blank"
      ? current.data.hint
      : undefined;

  const canSubmit = (() => {
    if (!current) return false;
    if (current.kind === "mc") return answer.selected >= 0;
    return answer.inputs.some((v) => v.trim() !== "");
  })();

  const progress = items.length > 0 ? (currentIdx / items.length) * 100 : 0;

  // ===== 결과 화면 =====
  if (phase === "result") {
    const total = records.length;
    const correctCount = records.filter((r) => r.correct).length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const hintUsedCount = records.filter((r) => r.usedHint).length;

    const byKind = (kind: ExamItem["kind"]) => {
      const list = records.filter((r) => r.kind === kind);
      const ok = list.filter((r) => r.correct).length;
      return { total: list.length, ok };
    };
    const mcStat = byKind("mc");
    const shortStat = byKind("short");
    const blankStat = byKind("blank");

    return (
      <div className="safe-x safe-top mx-auto max-w-2xl px-4 py-8 sm:py-14">
        <div className="app-card p-8 text-center animate-pop">
          <div className="text-5xl mb-4">
            {pct >= 80 ? "🏆" : pct >= 50 ? "📝" : "💪"}
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">실전 시험 완료!</h2>
          <p className="text-slate-400 mb-6">
            {total}문제 중{" "}
            <span className="text-sky-300 font-semibold">{correctCount}개 정답</span>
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
                  stroke={pct >= 80 ? "#22c55e" : pct >= 50 ? "#38bdf8" : "#ef4444"}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - pct / 100)}`}
                  style={{ transition: "stroke-dashoffset 0.8s ease" }}
                />
              </svg>
              <span className="absolute text-2xl font-bold text-white">{pct}%</span>
            </div>
          </div>

          {/* 유형별 통계 */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {(
              [
                ["객관식", mcStat],
                ["단답형", shortStat],
                ["서술형", blankStat],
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

          {hintUsedCount > 0 && (
            <p className="text-slate-400 text-sm mb-8">
              💡 힌트 사용:{" "}
              <span className="text-sky-300 font-semibold">{hintUsedCount}</span>
              문제
            </p>
          )}
          {hintUsedCount === 0 && <div className="mb-2" />}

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
            <button className="btn btn-primary" onClick={() => startExam(items.length)}>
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
            <h1 className="text-xl font-bold text-white">🎯 실전 시험 연습</h1>
            <p className="text-xs text-slate-400">
              직접 시험범위(CH09~14) · 객관식 + 단답형 + 서술형 랜덤 출제
            </p>
          </div>
        </div>

        <div className="app-card p-6 animate-fade-up mb-6">
          <h2 className="text-lg font-bold text-white mb-3">시험 구성</h2>
          <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
            <li>매번 문제은행에서 <span className="text-sky-300 font-semibold">랜덤</span>으로 새 시험이 생성됩니다</li>
            <li>유형 비중: 객관식 ~50% · 단답형 ~25% · 서술형 ~25%</li>
            <li>모든 문제는 <span className="text-sky-300 font-semibold">직접 시험범위</span> 안에서만 출제</li>
            <li>각 문제마다 제출 후 정답·해설 확인</li>
          </ul>
        </div>

        <h2 className="mb-3 text-sm font-semibold text-slate-400 animate-fade-up">
          문제 수 선택
        </h2>
        <div className="grid gap-4 sm:grid-cols-3 animate-fade-up">
          {EXAM_COUNT_OPTIONS.map((count) => (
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
          <span className="scope-badge is-exam">{TYPE_LABEL[current.kind]}</span>
          {current.kind !== "mc" && (
            <span className="scope-badge is-base">{current.data.chapter}</span>
          )}
          {current.kind === "mc" && (
            <span className="text-xs text-slate-500">{current.data.source}</span>
          )}
          {current.kind === "blank" && (
            <span className="text-xs text-slate-500">{current.data.source}</span>
          )}
        </div>

        {/* ===== 객관식 ===== */}
        {current.kind === "mc" && (
          <>
            <h2 className="text-lg font-bold text-white mb-1">
              {current.data.prompt}
            </h2>
            {current.data.detail && (
              <p className="text-sm text-slate-400 mb-4">{current.data.detail}</p>
            )}
            <div className="space-y-2 mt-4">
              {current.data.options.map((opt, i) => {
                const isSelected = answer.selected === i;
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
                    onClick={() => handleSelectMc(i)}
                    disabled={submitted}
                  >
                    <span className="option-key">{OPTION_KEYS[i]}</span>
                    <span className="option-text">{opt}</span>
                  </button>
                );
              })}
            </div>
            {submitted && current.data.explanation && (
              <div className="mt-4 rounded-lg bg-slate-800/60 border border-slate-700/50 px-4 py-3 text-sm text-slate-300 animate-fade-up">
                <span className="font-semibold text-sky-300">해설 </span>
                {current.data.explanation}
              </div>
            )}
          </>
        )}

        {/* ===== 단답형 ===== */}
        {current.kind === "short" && (
          <>
            <h2 className="text-lg font-bold text-white mb-4">
              {current.data.prompt}
            </h2>
            <input
              ref={(el) => {
                inputRefs.current[0] = el;
              }}
              type="text"
              value={answer.inputs[0] ?? ""}
              onChange={(e) => handleInputChange(0, e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, 0)}
              disabled={submitted}
              placeholder="답을 입력하세요"
              className={[
                "w-full rounded-lg border px-4 py-3 text-base font-mono outline-none transition-colors",
                "bg-slate-800 placeholder:text-slate-600",
                submitted
                  ? gradeItem(current, answer)
                    ? "border-emerald-400 text-emerald-300 bg-emerald-400/10"
                    : "border-rose-400 text-rose-300 bg-rose-400/10"
                  : "border-slate-600 text-sky-200 focus:border-sky-400",
              ].join(" ")}
            />
            {submitted && (
              <div className="mt-4 rounded-lg p-3 text-sm border border-slate-700/50 animate-fade-up">
                {gradeItem(current, answer) ? (
                  <p className="text-emerald-400 font-semibold">
                    🎉 정답!
                    {usedHint && (
                      <span className="ml-2 text-xs text-sky-300/80">(힌트 사용)</span>
                    )}
                  </p>
                ) : (
                  <p className="text-rose-300">
                    <span className="text-rose-400 font-semibold">오답 </span>· 정답:{" "}
                    <code className="text-emerald-300">{current.data.answers[0]}</code>
                  </p>
                )}
              </div>
            )}
          </>
        )}

        {/* ===== 서술형(빈칸) ===== */}
        {current.kind === "blank" && (
          <>
            <h2 className="text-lg font-bold text-white mb-4">{current.data.title}</h2>
            {current.data.note && (
              <div className="mb-4 rounded-lg bg-amber-400/10 border border-amber-400/30 px-4 py-2 text-xs text-amber-300">
                ⚠️ {current.data.note}
              </div>
            )}
            <div className="rounded-xl bg-[#0a0f1d] border border-slate-700/50 p-4 font-mono text-sm leading-relaxed overflow-x-auto">
              <pre className="whitespace-pre-wrap break-words">
                {parseSegments(current.data.codeWithBlanks).map((seg, i) => {
                  if (!seg.isBlank) {
                    return (
                      <span key={i} className="text-slate-200">
                        {seg.text}
                      </span>
                    );
                  }
                  const bi = seg.blankIndex;
                  const isCorrect =
                    submitted &&
                    matchAnswer(answer.inputs[bi] ?? "", current.data.answers[bi]);
                  const isWrong = submitted && !isCorrect;
                  return (
                    <span key={i} className="inline-flex items-center">
                      <input
                        ref={(el) => {
                          inputRefs.current[bi] = el;
                        }}
                        type="text"
                        value={answer.inputs[bi] ?? ""}
                        onChange={(e) => handleInputChange(bi, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, bi)}
                        disabled={submitted}
                        placeholder={`빈칸 ${bi + 1}`}
                        className={[
                          "inline-block min-w-[80px] max-w-[240px] rounded-md border px-2 py-0.5 text-sm font-mono",
                          "bg-slate-800 outline-none transition-colors",
                          "placeholder:text-slate-600",
                          isCorrect
                            ? "border-emerald-400 text-emerald-300 bg-emerald-400/10"
                            : isWrong
                            ? "border-rose-400 text-rose-300 bg-rose-400/10"
                            : "border-slate-600 text-sky-200 focus:border-sky-400",
                        ].join(" ")}
                        style={{
                          width: `${Math.max(
                            80,
                            (answer.inputs[bi]?.length ?? 0) * 10 + 60
                          )}px`,
                        }}
                      />
                      {submitted && isWrong && (
                        <span className="ml-1 text-emerald-400 text-xs font-semibold">
                          → {current.data.answers[bi]}
                        </span>
                      )}
                    </span>
                  );
                })}
              </pre>
            </div>
            {submitted && (
              <div className="mt-4 rounded-lg p-3 text-sm border border-slate-700/50 animate-fade-up">
                {gradeItem(current, answer) ? (
                  <p className="text-emerald-400 font-semibold">
                    🎉 전부 정답!
                    {usedHint && (
                      <span className="ml-2 text-xs text-sky-300/80">(힌트 사용)</span>
                    )}
                  </p>
                ) : (
                  <div>
                    <p className="text-rose-400 font-semibold mb-2">
                      틀린 빈칸이 있습니다
                    </p>
                    {current.data.answers.map((ans, i) => (
                      <div key={i} className="flex gap-2 text-xs mt-1">
                        <span
                          className={
                            matchAnswer(answer.inputs[i] ?? "", ans)
                              ? "text-emerald-400"
                              : "text-rose-400"
                          }
                        >
                          {matchAnswer(answer.inputs[i] ?? "", ans) ? "✓" : "✗"}
                        </span>
                        <span className="text-slate-400">빈칸 {i + 1}:</span>
                        <code className="text-emerald-300">{ans}</code>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* 힌트 표시 (단답형/서술형) */}
        {showHint && current.kind !== "mc" && (
          <div className="mt-4 rounded-lg bg-sky-400/10 border border-sky-400/30 px-4 py-3 text-sm text-sky-200 animate-fade-up">
            <span className="font-semibold text-sky-300">💡 힌트 </span>
            {currentHint ?? "이 문제에는 등록된 힌트가 없습니다."}
          </div>
        )}

        {/* 액션 버튼 */}
        <div className="mt-5 flex gap-3">
          {!submitted ? (
            <>
              {current.kind !== "mc" && (
                <button
                  className={`btn ${showHint ? "btn-primary" : "btn-ghost"} !px-4`}
                  onClick={handleToggleHint}
                  type="button"
                >
                  💡 힌트{usedHint ? " ✓" : ""}
                </button>
              )}
              <button
                className="btn btn-primary flex-1"
                onClick={handleSubmit}
                disabled={!canSubmit}
              >
                제출하기
              </button>
            </>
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
