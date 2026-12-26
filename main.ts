// Entry for make.fun bounty: One Image Prompt That Always Works
// Writes the two-line entry to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Eye-level photo, subject in plain daylight, chipped blue mug steaming beside it, nothing staged
Detail: chipped blue mug
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
