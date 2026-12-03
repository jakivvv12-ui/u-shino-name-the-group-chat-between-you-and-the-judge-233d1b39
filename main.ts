import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = "Judge Is Typing... (Please Be Kind)";

if (text.trim().length === 0 || text.length > 140) {
  throw new Error("entry text must be 1-140 characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${text}\n`, "utf8");
