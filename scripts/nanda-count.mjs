// Count NANDA Index entries with no validated agent card (cardValidation is null).
// GET only. Writes one line to evidence/nanda/<UTC date>_count.txt:
//   <read time ISO>,<entries>,<cardValidation null>,<cardValidation set>
// The 2026-11-22 file uses the same columns.
//
// Usage: node scripts/nanda-count.mjs
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const API = "https://api.nandaindex.org/api/v1/index";
const PAGE = 100;

const entries = [];
for (let offset = 0; offset < 10_000; offset += PAGE) {
  const res = await fetch(`${API}?limit=${PAGE}&offset=${offset}`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`GET offset=${offset} answered ${res.status}`);
  const page = await res.json();
  if (!Array.isArray(page)) throw new Error(`GET offset=${offset} did not return a list`);
  entries.push(...page);
  if (page.length < PAGE) break;
}

const readAt = new Date().toISOString();
const unvalidated = entries.filter((e) => (e?.extensions?.["org.projectnanda"]?.cardValidation ?? null) === null).length;
const line = `${readAt},${entries.length},${unvalidated},${entries.length - unvalidated}`;
const dir = path.join(ROOT, "evidence", "nanda");
await mkdir(dir, { recursive: true });
const file = path.join(dir, `${readAt.slice(0, 10)}_count.txt`);
await writeFile(file, line);
console.log(`${path.relative(ROOT, file)}: ${line}`);
