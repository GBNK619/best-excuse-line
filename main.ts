import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Validation (read-back, 2026-12-09): ENTRY is the exact 105-character
// line, written verbatim with no trailing newline added, so entry.txt
// contains exactly those 105 characters (gate: 1-140). Paths resolve
// from import.meta.url via fileURLToPath + path.dirname; only Node
// built-ins are used (node:fs, node:path, node:url) — no Deno APIs.
const ENTRY =
  "I didn't miss the deadline, the deadline moved. It saw my calendar and filed for a transfer to next week.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
