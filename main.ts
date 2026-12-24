import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You sat on me to close me, dragged me through two airports, and now I live by the door. Unopened. A week now.";

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error("Entry must be a single line of 1 to 160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
