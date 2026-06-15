import { useState, useRef, useEffect, useCallback } from "react";
import type { ShortAnswerQuestion, ShortAnswerRecord } from "../types";
import {
  shortAnswerQuestions,
  totalShortAnswerCount,
  sectionLabels,
} from "../data/shortAnswerData";

interface Props {
  onHome: () => void;
}

type Phase = "list" | "practice" | "result";

// 빈칸 개수 세기
function countBlanks(code: string): number {
  return (code.match(/_{2,}/g) ?? []).length;
}

// 빈칸을 번호 마커로 치환하여 segments 분리
function parseSegments(code: string): { text: string; isBlank: boolean; blankIndex: number }[] {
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

// 정답 비교 (대소문자 무시, 앞뒤 공백 무시)
function isCorrectAnswer(input: string, answer: string): boolean {
  return input.trim() === answer.trim();
}

export default function ShortAnswer({ onHome }: Props) {
  const [phase, setPhase] = useState<Phase>("list");
  const [filter, setFilter] = useState<string>("all"); // "all" | section key
  const [queue, setQueue] = useState<ShortAnswerQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [inputs, setInputs] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [records, setRecords] = useState<ShortAnswerRecord[]>([]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const currentQ = queue[currentIdx] ?? null;
  const blankCount = currentQ ? countBlanks(currentQ.codeWithBlanks) : 0;

  // 새 문제 시작 시 inputs 초기화
  useEffect(() => {
    if (currentQ) {
      setInputs(Array(blankCount).fill(""));
      setSubmitted(false);
      setShowHint(false);
      setUsedHint(false);
      inputRefs.current = Array(blankCount).fill(null);
    }
  }, [currentIdx, currentQ, blankCount]);

  // 첫 번째 input에 포커스
  useEffect(() => {
    if (!submitted && inputRefs.current[0]) {
      inputRefs.current[0]?.focus();
    }
  }, [currentIdx, submitted]);

  const startPractice = useCallback(
    (sectionFilter: string) => {
      const filtered =
        sectionFilter === "all"
          ? shortAnswerQuestions
          : shortAnswerQuestions.filter((q) => q.section === sectionFilter);
      setQueue(filtered);
      setCurrentIdx(0);
      setRecords([]);
      setFilter(sectionFilter);
      setPhase("practice");
    },
    []
  );

  const handleInputChange = (idx: number, value: string) => {
    setInputs((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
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
    if (!currentQ || submitted) return;
    const correctFlags = currentQ.answers.map((ans, i) =>
      isCorrectAnswer(inputs[i] ?? "", ans)
    );
    const allCorrect = correctFlags.every(Boolean);
    const record: ShortAnswerRecord = {
      questionId: currentQ.id,
      inputs: [...inputs],
      correct: correctFlags,
      usedHint,
    };
    setRecords((prev) => [...prev, record]);
    setSubmitted(true);
    if (allCorrect) {
      // 맞으면 약간의 딜레이 후 자동 이동
      setTimeout(() => goNext(record), 800);
    }
  };

  const goNext = (latestRecord?: ShortAnswerRecord) => {
    const allRecords = latestRecord
      ? [...records, latestRecord]
      : records;

    if (currentIdx + 1 >= queue.length) {
      setRecords(allRecords);
      setPhase("result");
    } else {
      if (latestRecord && !records.find((r) => r.questionId === latestRecord.questionId)) {
        setRecords(allRecords);
      }
      setCurrentIdx((i) => i + 1);
    }
  };

  const handleNextManual = () => {
    if (!submitted) return;
    goNext();
  };

  const handleToggleHint = () => {
    setShowHint((prev) => {
      const next = !prev;
      if (next) setUsedHint(true); // 한 번이라도 열면 사용한 것으로 기록
      return next;
    });
  };

  const progress = queue.length > 0 ? ((currentIdx) / queue.length) * 100 : 0;

  // ===== 결과 화면 =====
  if (phase === "result") {
    const totalBlanks = records.reduce((sum, r) => sum + r.correct.length, 0);
    const correctBlanks = records.reduce(
      (sum, r) => sum + r.correct.filter(Boolean).length,
      0
    );
    const allCorrectQs = records.filter((r) => r.correct.every(Boolean)).length;
    const pct = totalBlanks > 0 ? Math.round((correctBlanks / totalBlanks) * 100) : 0;
    const hintUsedCount = records.filter((r) => r.usedHint).length;

    return (
      <div className="safe-x safe-top mx-auto max-w-2xl px-4 py-8 sm:py-14">
        <div className="app-card p-8 text-center animate-pop">
          <div className="text-5xl mb-4">{pct >= 80 ? "🎉" : pct >= 50 ? "📝" : "💪"}</div>
          <h2 className="text-2xl font-bold text-white mb-2">연습 완료!</h2>
          <p className="text-slate-400 mb-6">
            {queue.length}문제 · 빈칸 {totalBlanks}개 중{" "}
            <span className="text-sky-300 font-semibold">{correctBlanks}개 정답</span>
          </p>

          {/* 원형 진행률 */}
          <div className="flex justify-center mb-8">
            <div className="relative inline-flex items-center justify-center">
              <svg width="120" height="120" className="-rotate-90">
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50" fill="none"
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

          <p className="text-slate-400 text-sm mb-2">
            완전 정답 문제: <span className="text-white font-semibold">{allCorrectQs}</span> / {queue.length}
          </p>
          {hintUsedCount > 0 && (
            <p className="text-slate-400 text-sm mb-8">
              💡 힌트 사용: <span className="text-sky-300 font-semibold">{hintUsedCount}</span>문제
            </p>
          )}
          {hintUsedCount === 0 && <div className="mb-8" />}

          {/* 틀린 문제 목록 */}
          {records.some((r) => r.correct.some((c) => !c)) && (
            <div className="mb-8 text-left">
              <h3 className="text-sm font-semibold text-slate-400 mb-3">틀린 빈칸이 있는 문제</h3>
              <div className="space-y-3">
                {records
                  .filter((r) => r.correct.some((c) => !c))
                  .map((r) => {
                    const q = shortAnswerQuestions.find((q) => q.id === r.questionId)!;
                    return (
                      <div key={r.questionId} className="app-card p-4 text-sm">
                        <p className="font-semibold text-white mb-2">{q.title}</p>
                        {q.answers.map((ans, i) => (
                          <div key={i} className="flex gap-2 text-xs mt-1">
                            <span className={r.correct[i] ? "text-emerald-400" : "text-rose-400"}>
                              {r.correct[i] ? "✓" : "✗"}
                            </span>
                            <span className="text-slate-400">빈칸 {i + 1}:</span>
                            <span className="text-slate-300">
                              입력: <code className="text-rose-300">{r.inputs[i] || "(없음)"}</code>
                            </span>
                            {!r.correct[i] && (
                              <span className="text-slate-400">
                                → 정답: <code className="text-emerald-300">{ans}</code>
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button className="btn btn-ghost" onClick={onHome}>
              ← 홈으로
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => {
                setPhase("list");
                setRecords([]);
              }}
            >
              섹션 선택
            </button>
            <button
              className="btn btn-primary"
              onClick={() => startPractice(filter)}
            >
              다시 풀기
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ===== 섹션 선택 화면 =====
  if (phase === "list") {
    return (
      <div className="safe-x safe-top mx-auto max-w-2xl px-4 py-8 sm:py-14">
        {/* 헤더 */}
        <div className="mb-6 flex items-center gap-3 animate-fade-up">
          <button className="btn btn-ghost !px-3 !py-2 text-sm" onClick={onHome}>
            ← 나가기
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">✏️ 서술형 손코딩 연습</h1>
            <p className="text-xs text-slate-400">
              총 {totalShortAnswerCount}문제 · 빈칸에 직접 타이핑
            </p>
          </div>
        </div>

        {/* 전체 풀기 카드 */}
        <div className="mb-6 animate-fade-up">
          <button
            className="chapter-card w-full p-6 text-left"
            onClick={() => startPractice("all")}
          >
            <span className="scope-badge is-exam mb-3 block w-fit">⭐ 전체</span>
            <h3 className="text-xl font-bold text-white">전체 문제 풀기</h3>
            <p className="mt-1 text-sm text-slate-400">
              A~E 섹션 전부 · {totalShortAnswerCount}문제
            </p>
            <p className="mt-4 text-sm font-semibold text-sky-300">시작 →</p>
          </button>
        </div>

        {/* 섹션별 */}
        <h2 className="mb-3 text-sm font-semibold text-slate-400 animate-fade-up">
          섹션별 연습
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 animate-fade-up">
          {Object.entries(sectionLabels).map(([key, label]) => {
            const count = shortAnswerQuestions.filter((q) => q.section === key).length;
            return (
              <button
                key={key}
                className="chapter-card p-5 text-left"
                onClick={() => startPractice(key)}
              >
                <span className="text-sm font-bold text-sky-300 mb-1 block">
                  섹션 {key}
                </span>
                <h3 className="text-base font-semibold text-white line-clamp-2">{label}</h3>
                <p className="mt-3 text-sm text-slate-400">{count}문제</p>
              </button>
            );
          })}
        </div>

        {/* 팁 */}
        <div className="mt-8 app-card p-4 text-sm text-slate-400 animate-fade-up">
          <p className="font-semibold text-slate-300 mb-1">💡 사용법</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>빈칸에 직접 답을 입력하세요</li>
            <li><kbd className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-200 text-xs">Enter</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-200 text-xs">Tab</kbd>으로 다음 빈칸 이동</li>
            <li>마지막 빈칸에서 <kbd className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-200 text-xs">Enter</kbd>를 누르면 채점</li>
          </ul>
        </div>
      </div>
    );
  }

  // ===== 연습 화면 =====
  if (!currentQ) return null;

  const segments = parseSegments(currentQ.codeWithBlanks);

  return (
    <div className="safe-x safe-top mx-auto max-w-2xl px-4 py-6 sm:py-10">
      {/* 상단 바 */}
      <div className="mb-5 flex items-center justify-between animate-fade-up">
        <button
          className="btn btn-ghost !px-3 !py-2 text-sm"
          onClick={() => setPhase("list")}
        >
          ← 나가기
        </button>
        <span className="text-sm text-slate-400">
          {currentIdx + 1} / {queue.length}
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
          <span className="scope-badge is-exam">{currentQ.chapter}</span>
          <span className="text-xs text-slate-500">{currentQ.source}</span>
        </div>

        <h2 className="text-lg font-bold text-white mb-4">{currentQ.title}</h2>

        {/* 주의사항 */}
        {currentQ.note && (
          <div className="mb-4 rounded-lg bg-amber-400/10 border border-amber-400/30 px-4 py-2 text-xs text-amber-300">
            ⚠️ {currentQ.note}
          </div>
        )}

        {/* 코드 + 빈칸 */}
        <div className="rounded-xl bg-[#0a0f1d] border border-slate-700/50 p-4 font-mono text-sm leading-relaxed overflow-x-auto">
          <pre className="whitespace-pre-wrap break-words">
            {segments.map((seg, i) => {
              if (!seg.isBlank) {
                return <span key={i} className="text-slate-200">{seg.text}</span>;
              }
              const bi = seg.blankIndex;
              const isCorrect = submitted && isCorrectAnswer(inputs[bi] ?? "", currentQ.answers[bi]);
              const isWrong = submitted && !isCorrect;
              return (
                <span key={i} className="inline-flex items-center">
                  <input
                    ref={(el) => {
                      inputRefs.current[bi] = el;
                    }}
                    type="text"
                    value={inputs[bi] ?? ""}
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
                    style={{ width: `${Math.max(80, (inputs[bi]?.length ?? 0) * 10 + 60)}px` }}
                  />
                  {submitted && isWrong && (
                    <span className="ml-1 text-emerald-400 text-xs font-semibold">
                      → {currentQ.answers[bi]}
                    </span>
                  )}
                </span>
              );
            })}
          </pre>
        </div>

        {/* 채점 결과 요약 */}
        {submitted && (
          <div className="mt-4 rounded-lg p-3 text-sm animate-fade-up border border-slate-700/50">
            {currentQ.answers.every((ans, i) =>
              isCorrectAnswer(inputs[i] ?? "", ans)
            ) ? (
              <p className="text-emerald-400 font-semibold">
                🎉 전부 정답!{usedHint && <span className="ml-2 text-xs text-sky-300/80">(힌트 사용)</span>}
              </p>
            ) : (
              <div>
                <p className="text-rose-400 font-semibold mb-2">틀린 빈칸이 있습니다</p>
                {currentQ.answers.map((ans, i) => (
                  <div key={i} className="flex gap-2 text-xs mt-1">
                    <span className={isCorrectAnswer(inputs[i] ?? "", ans) ? "text-emerald-400" : "text-rose-400"}>
                      {isCorrectAnswer(inputs[i] ?? "", ans) ? "✓" : "✗"}
                    </span>
                    <span className="text-slate-400">빈칸 {i + 1}:</span>
                    <code className="text-emerald-300">{ans}</code>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 힌트 표시 */}
        {showHint && (
          <div className="mt-4 rounded-lg bg-sky-400/10 border border-sky-400/30 px-4 py-3 text-sm text-sky-200 animate-fade-up">
            <span className="font-semibold text-sky-300">💡 힌트 </span>
            {currentQ.hint ?? "이 문제에는 등록된 힌트가 없습니다."}
          </div>
        )}

        {/* 액션 버튼 */}
        <div className="mt-5 flex gap-3">
          {!submitted ? (
            <>
              <button
                className={`btn ${showHint ? "btn-primary" : "btn-ghost"} !px-4`}
                onClick={handleToggleHint}
                type="button"
              >
                💡 힌트{usedHint ? " ✓" : ""}
              </button>
              <button
                className="btn btn-primary flex-1"
                onClick={handleSubmit}
                disabled={inputs.every((v) => !v.trim())}
              >
                제출하기
              </button>
            </>
          ) : (
            <button
              className="btn btn-primary flex-1"
              onClick={handleNextManual}
            >
              {currentIdx + 1 >= queue.length ? "결과 보기" : "다음 문제 →"}
            </button>
          )}
        </div>

        {/* 키보드 힌트 */}
        {!submitted && (
          <p className="mt-3 text-center text-xs text-slate-600">
            마지막 빈칸에서 Enter → 자동 채점
          </p>
        )}
      </div>
    </div>
  );
}
