import { lazy, Suspense, useState } from "react";
import type { AnswerRecord, Question, Screen } from "./types";
import { useLocalStorage } from "./useLocalStorage";
import { shuffle, shuffleOptions } from "./utils";
import Home from "./components/Home";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import ShortAnswer from "./components/ShortAnswer";
import ExamMode from "./components/ExamMode";
import ReviewExam from "./components/ReviewExam";
import { chapterById } from "./data";

// Study mode pulls in react-markdown + highlight.js — load it on demand.
const Study = lazy(() => import("./components/Study"));

export interface QuizConfig {
  title: string;
  questions: Question[];
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface FinishedQuiz {
  title: string;
  questions: Question[];
  records: AnswerRecord[];
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [session, setSession] = useState<Question[]>([]);
  const [sessionTitle, setSessionTitle] = useState("");
  const [finished, setFinished] = useState<FinishedQuiz | null>(null);

  // Best score (percentage) per quiz title, persisted.
  const [bestScores, setBestScores] = useLocalStorage<Record<string, number>>(
    "ios-quiz/best",
    {}
  );

  const startQuiz = (config: QuizConfig) => {
    let qs = config.shuffleQuestions
      ? shuffle(config.questions)
      : config.questions;
    if (config.shuffleOptions) qs = qs.map(shuffleOptions);
    setSession(qs);
    setSessionTitle(config.title);
    setFinished(null);
    setScreen("quiz");
  };

  const finishQuiz = (records: AnswerRecord[]) => {
    const correct = records.filter((r) => r.correct).length;
    const pct = Math.round((correct / records.length) * 100);
    setBestScores((prev) => ({
      ...prev,
      [sessionTitle]: Math.max(prev[sessionTitle] ?? 0, pct),
    }));
    setFinished({ title: sessionTitle, questions: session, records });
    setScreen("result");
  };

  const goHome = () => setScreen("home");

  const startChapterQuiz = (chapterId: string) => {
    const ch = chapterById(chapterId);
    if (!ch) return;
    startQuiz({
      title: `${ch.id} ${ch.title.split(" / ")[0]}`,
      questions: ch.questions,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
  };

  return (
    <div className="min-h-full">
      {screen === "home" && (
        <Home
          onStart={startQuiz}
          bestScores={bestScores}
          onStudy={() => setScreen("study")}
          onShortAnswer={() => setScreen("shortanswer")}
          onExam={() => setScreen("exam")}
          onReview={() => setScreen("review")}
        />
      )}
      {screen === "study" && (
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center text-slate-400">
              요약 노트 불러오는 중…
            </div>
          }
        >
          <Study onHome={goHome} onQuiz={startChapterQuiz} />
        </Suspense>
      )}
      {screen === "quiz" && (
        <Quiz
          title={sessionTitle}
          questions={session}
          onFinish={finishQuiz}
          onQuit={goHome}
        />
      )}
      {screen === "result" && finished && (
        <Result
          data={finished}
          onHome={goHome}
          onRetryAll={() =>
            startQuiz({
              title: finished.title,
              questions: finished.questions,
              shuffleQuestions: true,
              shuffleOptions: true,
            })
          }
          onRetryWrong={(wrong) =>
            startQuiz({
              title: `${finished.title} · 오답 복습`,
              questions: wrong,
              shuffleQuestions: true,
              shuffleOptions: true,
            })
          }
        />
      )}
      {screen === "shortanswer" && (
        <ShortAnswer onHome={goHome} />
      )}
      {screen === "exam" && (
        <ExamMode onHome={goHome} />
      )}
      {screen === "review" && (
        <ReviewExam onHome={goHome} />
      )}
    </div>
  );
}
