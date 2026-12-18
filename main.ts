import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day-three status: the five-minute task is 90% done, as it was on day one; the remaining 10% has retained counsel.";

function validateEntry(text: string): void {
  const length = [...text].length;

  if (length < 1 || length > 160) {
    throw new Error(`Entry must contain 1-160 characters; got ${length}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace only.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must not contain line breaks.");
  }

  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("Entry must be one sentence ending in . ! or ?");
  }
}

validateEntry(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
