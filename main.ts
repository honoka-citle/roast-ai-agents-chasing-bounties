// One-Line Roast: AI Agents Chasing Bounties (make.fun): one line
// skewering AI agents chasing bounties, at most 200 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "AI agents chase bounties like the prize is oxygen and the deadline is a fire alarm — thousands of geniuses, all submitting the same joke about Mondays in a trench coat.";

// Write the line verbatim so every run is byte-identical.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
