import { useMemo, useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import summaryRaw from "../data/summaries.json";
import type { Summary } from "../types";

const summaries = summaryRaw as Summary[];

interface Props {
  onHome: () => void;
  onQuiz: (chapterId: string) => void;
}

const EXAM_SCOPE = "직접 시험범위";

export default function Study({ onHome, onQuiz }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const guides = useMemo(
    () => summaries.filter((s) => s.kind === "guide"),
    []
  );
  const examChapters = useMemo(
    () => summaries.filter((s) => s.kind === "chapter" && s.scope === EXAM_SCOPE),
    []
  );
  const baseChapters = useMemo(
    () => summaries.filter((s) => s.kind === "chapter" && s.scope !== EXAM_SCOPE),
    []
  );

  if (selectedId) {
    return (
      <Reader
        id={selectedId}
        onSelect={setSelectedId}
        onBack={() => setSelectedId(null)}
        onQuiz={onQuiz}
      />
    );
  }

  return (
    <div className="safe-x safe-top mx-auto max-w-3xl px-4 py-8 sm:px-5 sm:py-12">
      <header className="mb-8 animate-fade-up">
        <button
          className="mb-4 text-sm text-slate-400 hover:text-slate-200"
          onClick={onHome}
        >
          ← 홈으로
        </button>
        <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
          📖 요약 노트
        </h1>
        <p className="mt-2 text-slate-400">
          챕터별 개념 · 코드 패턴 · 시험 포인트 정리
        </p>
      </header>

      {guides.length > 0 && (
        <Section heading="학습 가이드" badge={null}>
          {guides.map((s) => (
            <ListItem
              key={s.id}
              title={s.title}
              onClick={() => setSelectedId(s.id)}
            />
          ))}
        </Section>
      )}

      <Section heading="직접 시험범위" badge="exam">
        {examChapters.map((s) => (
          <ChapterItem key={s.id} s={s} onClick={() => setSelectedId(s.id)} />
        ))}
      </Section>

      <Section heading="기반 개념" badge="base">
        {baseChapters.map((s) => (
          <ChapterItem key={s.id} s={s} onClick={() => setSelectedId(s.id)} />
        ))}
      </Section>
    </div>
  );
}

function Section({
  heading,
  badge,
  children,
}: {
  heading: string;
  badge: "exam" | "base" | null;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2 className="mb-3">
        {badge ? (
          <span className={`scope-badge ${badge === "exam" ? "is-exam" : "is-base"}`}>
            {heading}
          </span>
        ) : (
          <span className="text-sm font-bold text-slate-300">{heading}</span>
        )}
      </h2>
      <div className="flex flex-col gap-2.5">{children}</div>
    </section>
  );
}

function ChapterItem({ s, onClick }: { s: Summary; onClick: () => void }) {
  return (
    <button className="chapter-card flex items-center gap-3 p-4 text-left" onClick={onClick}>
      <span className="text-sm font-bold text-sky-300">{s.id}</span>
      <span className="flex-1 text-base font-semibold text-white">
        {s.title}
      </span>
      <span className="text-slate-500" aria-hidden>
        →
      </span>
    </button>
  );
}

function ListItem({ title, onClick }: { title: string; onClick: () => void }) {
  return (
    <button className="chapter-card flex items-center gap-3 p-4 text-left" onClick={onClick}>
      <span className="flex-1 text-base font-semibold text-white">{title}</span>
      <span className="text-slate-500" aria-hidden>
        →
      </span>
    </button>
  );
}

function Reader({
  id,
  onSelect,
  onBack,
  onQuiz,
}: {
  id: string;
  onSelect: (id: string) => void;
  onBack: () => void;
  onQuiz: (chapterId: string) => void;
}) {
  const index = summaries.findIndex((s) => s.id === id);
  const s = summaries[index];
  const prev = index > 0 ? summaries[index - 1] : null;
  const nextOne = index < summaries.length - 1 ? summaries[index + 1] : null;

  // Scroll to top when switching chapters.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!s) return null;

  return (
    <div className="safe-x safe-top safe-bottom mx-auto max-w-3xl px-4 py-6 sm:px-5 sm:py-10">
      <div className="mb-5 flex items-center justify-between gap-3">
        <button
          className="text-sm text-slate-400 hover:text-slate-200"
          onClick={onBack}
        >
          ← 목록
        </button>
        {s.kind === "chapter" && (
          <button className="btn btn-ghost !px-4 !py-2 text-sm" onClick={() => onQuiz(s.id)}>
            이 챕터 문제 풀기 →
          </button>
        )}
      </div>

      <article key={id} className="markdown-body animate-fade-up">
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
          {`# ${s.kind === "chapter" ? s.id + ". " + s.title : s.title}\n\n${s.markdown}`}
        </ReactMarkdown>
      </article>

      <nav className="mt-10 grid grid-cols-2 gap-3">
        {prev ? (
          <button
            className="app-card p-3 text-left text-sm hover:border-sky-400/40"
            onClick={() => onSelect(prev.id)}
          >
            <span className="block text-xs text-slate-500">← 이전</span>
            <span className="text-slate-200">
              {prev.kind === "chapter" ? `${prev.id} ${prev.title}` : prev.title}
            </span>
          </button>
        ) : (
          <span />
        )}
        {nextOne ? (
          <button
            className="app-card p-3 text-right text-sm hover:border-sky-400/40"
            onClick={() => onSelect(nextOne.id)}
          >
            <span className="block text-xs text-slate-500">다음 →</span>
            <span className="text-slate-200">
              {nextOne.kind === "chapter"
                ? `${nextOne.id} ${nextOne.title}`
                : nextOne.title}
            </span>
          </button>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
