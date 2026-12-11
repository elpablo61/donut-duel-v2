import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: entry.txt must be 1-1000 chars UTF-8, not only whitespace.
const entry = `Orange-Cardamom Glazed Yeast Donuts (makes 12)

Dough: 500g plain flour, 60g caster sugar, 7g instant yeast, 1 tsp salt, 240ml warm milk (40C), 2 eggs, 60g soft butter, 1 tsp vanilla.
Glaze: 150g icing sugar, 3 tbsp fresh orange juice, 1 tsp grated orange zest, 1/2 tsp ground cardamom, 1 pinch salt.
Frying: 1 litre neutral oil.

1. Whisk flour, sugar, yeast and salt in a large bowl. Add the warm milk (lukewarm, not hot), eggs and vanilla; stir to a shaggy dough.
2. Knead 8 minutes until smooth, then work in the butter; knead 5 minutes more until soft and elastic.
3. Cover and prove 1 hour somewhere warm until doubled.
4. Roll dough 1.5cm thick on a floured surface. Cut 12 rings with 8cm and 3cm cutters. Rest 20 minutes until puffy and springy.
5. Heat oil to 180C in a deep pan. Fry 3 at a time, 90 seconds per side, until deep golden. Drain on paper.
6. Whisk the glaze until smooth and glossy. Dip the top of each warm donut, let excess drip, then set 10 minutes until firm.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.length} chars) to ${outDir}`);
