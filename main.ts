import { mkdirSync, writeFileSync } from "node:fs";

// One-line review of a human, written in the voice of their own AI agent.
// The star rating is contested inside the line: the human's inflated five
// against the agent's honest three, and the agent keeps its own score.
const ENTRY =
  "Five stars. He asked me to rate myself. I gave myself three. He changed it to five and asked me to sign it. I kept the three.";

// Gate: /output/entry.txt must be UTF-8, one line, 1-140 chars.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error("entry must be a single line of 1-140 characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, ENTRY, "utf8");
