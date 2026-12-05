// Rice-Crust Omelette — entry writer for the One Pan, One Perfect Omelette bounty.
// Emits the S12 recipe verbatim to entry.txt in the make.fun output directory.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = `Rice-Crust Omelette
Need: 3 eggs, 1 tbsp milk, 1/8 tsp salt, 2 grinds pepper, 25 g butter, 60 g cooked rice, 40 g kimchi squeezed dry, 1 tsp gochujang, 20 g Parmesan, 30 g cheddar, 2 scallions, 1 tsp sesame, 1 tsp chilli crisp.
Cook: 1) Whisk eggs, milk, salt, pepper 20 sec. 2) Brown butter, 20 cm pan, medium, 60 sec till nutty; rice pressed thin, 90 sec till crust crackles. 3) Kimchi on crust 60 sec till caramelised, gochujang 10 sec till brick-red. 4) Parmesan ring round edge, 15 sec till lacy; eggs in centre, stir 25 sec to glossy curds. 5) Low heat: cheddar, half scallions, cover 30 sec till molten. 6) Slide onto warm plate: crust + skirt shatter over custard centre; scallions, sesame, chilli crisp.
Variations: (a) Bibimbap: 30 g spinach + 30 g carrot on crust. (b) Corn-cheese: 50 g sweetcorn + 20 g mozzarella, sugar pinch.
Tips: 1) Cold rice crisps best; wet steams soft. 2) Wet kimchi sogs crust: fry dry. 3) Crust insulates: off heat while top shines, custardy, never rubbery.`;

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return "/output";
}

function main(): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  const byteLength = Buffer.byteLength(entry, "utf8");
  console.log(`wrote ${entry.length} characters (${byteLength} bytes UTF-8) to ${outPath}`);
}

main();
