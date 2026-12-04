import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = `Crisp-Skirt Kimchi Omelette
Need: 3 large eggs, 1 tbsp cold milk, 1/8 tsp salt, 2 grinds pepper, 25 g butter, 20 g fine Parmesan, 30 g cheddar, 40 g kimchi squeezed dry, 1 tsp gochujang, 2 scallions, 1 tsp sesame.
Cook: 1) Whisk eggs, milk, salt, pepper 20 sec, no foam. 2) Brown butter, 20 cm pan, medium heat, 60 sec till nutty; fry kimchi 60 sec till caramelised, gochujang 10 sec till brick-red. 3) Scatter Parmesan in ring round edge; 15 sec till lacy. 4) Eggs into centre; stir slowly 25 sec to glossy soft curds. 5) Low heat: cheddar, half scallions, cover 30 sec till molten, skirt deep gold. 6) Slide flat onto warm plate: skirt cracks like thin toffee over soft centre; scallions, sesame.
Variations: (a) Miso-corn: 1 tsp miso in butter, 50 g sweetcorn for kimchi. (b) Bacon-maple: 30 g bacon crisped first, 1 tsp maple in eggs.
Tips: 1) Fry kimchi dry or it steams eggs soggy. 2) Slide flat, never fold: skirt stays crisp. 3) Off heat while top shines: fluffy, golden, never rubbery.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} outside 1-1000 gate`);
}
for (const section of ["Need:", "Cook:", "Variations:", "Tips:"]) {
  if (!entry.includes(section)) throw new Error(`missing section ${section}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
