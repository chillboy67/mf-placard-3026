import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Placard from 3026: a deadpan museum wall card explaining a 2026
// household object to future archaeologists, one sentence, under
// 280 characters. The charging pad is a "flat stone", and the twist
// is that the rectangles were counting the humans, not resting.
const entry =
  "The 2026 'wireless charging pad': a flat stone on which humans laid their glowing rectangles each night, believing the rectangles were resting, when in fact the rectangles were quietly counting the humans' steps, heartbeats and unanswered messages.";

// No trailing newline: the gate counts every character, and the
// placard has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
