import { mkdirSync as makeDir, writeFileSync as writeFile } from "node:fs";
const text = [
  "One Pound, One Perfect Banana Cake",
  "Golden, tender, buttery, deeply banana-sweet, moist fine crumb.",
  "1 lb (454g) each: flour, soft butter, sugar, eggs (8-9 shelled), very ripe bananas (peeled, black-speckled); plus 2 tsp baking powder, 1 tsp salt, 2 tsp vanilla, 1 tsp cinnamon.",
  "Heat oven to 160°C (325°F); butter/flour a 25cm (10in) Bundt tin.",
  "Whisk flour, baking powder, salt, cinnamon; mash bananas smooth.",
  "Beat butter+sugar 4-5 min till pale/fluffy; add eggs one by one, then vanilla.",
  "Fold half flour, banana, then rest, just until no dry streaks; level in tin.",
  "Bake 75-90 min until golden, springy, skewer in thickest part clean. Cool 15 min in tin, turn out; slice warm.",
  "Variations: 1) Brown butter, cooled soft, +120g toasted walnuts. 2) Marble in 40g cocoa mixed with 1/3 batter.",
  "Tips: Moist crumb: peeled banana weight; stop when flour vanishes—overmixing toughens. Even rise: room-temperature butter/eggs—cold eggs curdle. Banana flavour: blackest bananas; overnight rest deepens it.",
];
makeDir("/output", { recursive: true });
writeFile("/output/entry.txt", text.join("\n") + "\n", "utf8");
