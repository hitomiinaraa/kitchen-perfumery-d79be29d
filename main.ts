// Small steady improvements compound into meaningful change over time.
// A 20 g kitchen batch: 2.0 g of oils in 18.0 g of alcohol, so every
// weight sits on a plain 0.1 g kitchen scale and the total adds up.
// Citrus and mint open it, grapefruit and ginger warm the middle, and
// the woods and incense carry the dry-down without turning it heavy.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Cool Citrus Woods (inspired by Bleu de Chanel) - 20.0 g batch",
  "A fresh citrus opening over warm woods, mixed like a small kitchen batch.",
  "Top: lemon 0.4 g, mint 0.2 g",
  "Heart: grapefruit 0.4 g, ginger 0.2 g",
  "Base: cedarwood 0.4 g, sandalwood 0.2 g, incense 0.2 g",
  "Perfumer's alcohol: 18.0 g (oils 2.0 g, total 20.0 g)",
  "1. Weigh the base oils into a clean glass bottle.",
  "2. Add the heart oils, then the top oils, and swirl gently.",
  "3. Pour in the alcohol, cap the bottle, and shake for 1 minute.",
  "4. Macerate 14 days in a dark, cool cupboard, shaking once a day.",
  "Patch test: dab a drop on your inner arm, wait 24 hours, and stop if it itches or reddens.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n"));
