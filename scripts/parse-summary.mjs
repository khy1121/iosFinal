// Splits ios_ppt_chapter_summary_code.md into per-section study entries.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SRC =
  process.argv[2] ||
  "C:/Users/rlagj/Downloads/ios_ppt_chapter_summary_code.md";
const OUT = resolve(__dirname, "../src/data/summaries.json");

const raw = readFileSync(SRC, "utf8").replace(/\r\n/g, "\n");

// Split into top-level (# ) blocks while keeping the heading text.
const parts = raw.split(/\n(?=# )/);
const entries = [];

for (const part of parts) {
  const m = part.match(/^#\s+(.+)\n([\s\S]*)$/);
  if (!m) continue;
  const heading = m[1].trim();
  const body = m[2].trim();

  // The very first block is the document title + meta — skip it.
  if (/^iOS Programming PPT/.test(heading)) continue;

  const chMatch = heading.match(/^(CH\d+)\.\s*(.+)$/);
  if (chMatch) {
    const id = chMatch[1];
    const title = chMatch[2].trim();
    const scope = /직접 시험범위/.test(body) ? "직접 시험범위" : "기반 개념";
    entries.push({ id, kind: "chapter", title, scope, markdown: body });
  } else {
    // Intro / checklist style sections.
    entries.push({
      id: heading,
      kind: "guide",
      title: heading,
      scope: "",
      markdown: body,
    });
  }
}

writeFileSync(OUT, JSON.stringify(entries, null, 2), "utf8");
console.log(`Parsed ${entries.length} summary sections -> ${OUT}`);
for (const e of entries) {
  console.log(`  [${e.kind}] ${e.id}${e.scope ? " · " + e.scope : ""}`);
}
