import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Recipe for the Perfect Bowl of Ramen (make.fun).
// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
// The trick: browning the miso in sesame oil until nutty builds a deep,
// roasted tare before the stock ever goes in. One sentence, 197 characters:
// broth, noodles, tare and toppings all land inside the 200-char gate.
const entry =
  "Brown 1 tbsp miso in sesame oil till nutty, add garlic, ginger, 500ml chicken stock, shiitake, 2 tsp soy, simmer 15 min, boil ramen noodles 90 sec, top with 6-min egg, scallions, nori, chili crisp.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
