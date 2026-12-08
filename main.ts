// Writes a reusable one-shot TypeScript prompt formula to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "You are a senior TypeScript engineer shipping {{APP}} in one pass. Constraints: strict tsconfig (strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes); no any, no ts-ignore, no non-null assertions; every thrown path is a typed Result or a caught error with context; public functions have explicit return types. Write tests with Vitest for the happy path and the failure path before calling it done. Proof required before you say shipped: tsc --noEmit, eslint, and vitest run all exit 0, and you paste those three command outputs. If a check fails, fix it and rerun all three. Use {{FEATURES}} as the scope; do not add features outside it.");
