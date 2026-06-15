// Parses ios_exam_chapter_questions.md into structured JSON.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC =
  process.argv[2] ||
  "C:/Users/rlagj/Downloads/ios_exam_chapter_questions.md";
const OUT = resolve(__dirname, "../src/data/questions.json");

const raw = readFileSync(SRC, "utf8");
const lines = raw.split(/\r?\n/);

const CIRCLED = { "①": 0, "②": 1, "③": 2, "④": 3 };

const chapters = [];
let current = null;
let inQuestions = false;
let q = null;

function pushQuestion() {
  if (q && current && q.options.length >= 2 && q.answer >= 0) {
    current.questions.push(q);
  }
  q = null;
}

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Chapter heading: "# CH09. Title"
  const chMatch = line.match(/^#\s+(CH\d+)\.\s*(.+)$/);
  if (chMatch) {
    pushQuestion();
    inQuestions = false;
    current = {
      id: chMatch[1],
      title: chMatch[2].trim(),
      scope: "",
      summary: [],
      questions: [],
    };
    chapters.push(current);
    continue;
  }
  if (!current) continue;

  // Scope line "- 범위 구분: **기반 개념**"
  const scopeMatch = line.match(/^- 범위 구분:\s*\*\*(.+?)\*\*/);
  if (scopeMatch && !inQuestions) {
    current.scope = scopeMatch[1].trim();
    continue;
  }

  // Start of question section
  if (/^##\s*객관식 문제/.test(line)) {
    inQuestions = true;
    continue;
  }
  // Summary bullets (before questions)
  if (!inQuestions && /^- /.test(line) && current.summary.length < 20) {
    const t = line.replace(/^- /, "").trim();
    if (t && !t.startsWith("범위 구분") && !t.startsWith("사용 PPT")) {
      current.summary.push(t);
    }
    continue;
  }

  if (!inQuestions) continue;

  // New question: "1. **text**"
  const qMatch = line.match(/^\s*\d+\.\s+\*\*(.+?)\*\*\s*$/);
  if (qMatch) {
    pushQuestion();
    q = {
      prompt: qMatch[1].trim(),
      detail: "",
      source: "",
      options: [],
      answer: -1,
      explanation: "",
    };
    continue;
  }
  if (!q) continue;

  const body = line.replace(/^\s*-\s*/, "");

  if (/^문제 설명:/.test(body)) {
    q.detail = body.replace(/^문제 설명:\s*/, "").trim();
    continue;
  }
  if (/^출처:/.test(body)) {
    q.source = body.replace(/^출처:\s*/, "").trim();
    continue;
  }
  const optMatch = body.match(/^([①②③④])\s*(.*)$/);
  if (optMatch) {
    q.options.push(optMatch[2].trim());
    continue;
  }
  if (/^정답:/.test(body)) {
    const m = body.match(/[①②③④]/);
    if (m) q.answer = CIRCLED[m[0]];
    continue;
  }
  if (/^해설:/.test(body)) {
    q.explanation = body
      .replace(/^해설:\s*/, "")
      .replace(/\*\*(.+?)\*\*/g, "$1")
      .trim();
    continue;
  }
}
pushQuestion();

// Assign stable ids
let totalQ = 0;
for (const ch of chapters) {
  ch.questions.forEach((qq, idx) => {
    qq.id = `${ch.id}-${idx + 1}`;
  });
  totalQ += ch.questions.length;
}

writeFileSync(OUT, JSON.stringify(chapters, null, 2), "utf8");
console.log(
  `Parsed ${chapters.length} chapters, ${totalQ} questions -> ${OUT}`
);
for (const ch of chapters) {
  console.log(`  ${ch.id} [${ch.scope}] ${ch.questions.length}q`);
}
