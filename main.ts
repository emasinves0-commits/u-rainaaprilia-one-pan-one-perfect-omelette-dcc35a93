// One Pan, One Perfect Omelette — entry program.
// Emits the gochujang kimchi omelette recipe as entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Gochujang Kimchi Omelette
Need: 3 large eggs, 1 tbsp cold water, 1/8 tsp salt, 2 grinds pepper, 20 g butter, 1 tsp gochujang, 40 g kimchi squeezed dry, 30 g mozzarella, 2 scallions, 1 tsp sesame seeds.
Cook: 1) Whisk eggs, water, salt, pepper 20 sec, no foam. 2) Melt butter in 20 cm nonstick pan, medium heat, 45 sec; fry kimchi 1 min till caramelised, stir in gochujang till brick-red, foaming. 3) Pour in eggs; stir slowly, scraping base, 30 sec to soft glossy curds; tilt pan so wet egg runs to edges. 4) Low heat: scatter mozzarella, half scallions; cover 30 sec till molten. 5) Fold onto warm plate; top with scallions, sesame. 5 min.
Variations: (a) Miso-chilli: 1 tsp white miso + 1/4 tsp chilli flakes for gochujang; 50 g sweetcorn for kimchi. (b) Korean street: 30 g cheddar + 1 tsp sugar in kimchi fry.
Tips: 1) Cold water steams, puffs eggs. 2) Fry kimchi dry: sugars caramelise, not soggy-steam eggs. 3) Fold while top shines: carryover heat sets it fluffy, golden, never rubbery.`;

// The gate accepts UTF-8 text of 1 to 1000 characters; fail loudly here
// rather than at the server if the recipe ever drifts out of range.
const chars = [...recipe].length;
if (chars === 0 || chars > 1000) {
  throw new Error(`recipe out of gate range: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
