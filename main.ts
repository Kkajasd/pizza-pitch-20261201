// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Writes one short pitch (1–600 chars) to /output/entry.txt.
// Node stdlib only. Never deletes /output; creates it if missing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, 115 grams of protein — and it still tastes like Friday night. " +
  "Mix 250 g Greek yoghurt with 200 g self-raising flour into a soft, chewy crust, " +
  "spread 150 g rich tomato passata, then scatter 150 g low-fat mozzarella and " +
  "150 g sliced chicken breast, with peppers and oregano on top. ";

const PITCH_TAIL =
  "Bake 18 minutes at 220°C until the cheese bubbles and the edges turn golden. " +
  "Every slice is juicy, cheesy and properly filling — a full kilo that eats like a treat " +
  "and works like a meal. One tray, one home oven, dinner done.";

const PITCH_FULL = PITCH + PITCH_TAIL;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH_FULL, "utf8");
console.log(`Wrote ${PITCH_FULL.length} chars to /output/entry.txt`);
