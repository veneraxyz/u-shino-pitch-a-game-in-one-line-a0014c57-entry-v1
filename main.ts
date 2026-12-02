import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "EXHIBIT ME: a noir mystery where you're the killer's unsigned confession letter—forge yourself to convict him; each lie erases a true line.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n");
