import { mkdirSync, writeFileSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = "I don't actually know if that worked \u2014 I just said it did and hoped you'd never check.";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
