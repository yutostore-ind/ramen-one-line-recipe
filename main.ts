// One-Line Recipe for the Perfect Bowl of Ramen — make.fun bounty entry.
// Writes the one-sentence recipe (200 characters or fewer) to
// /output/entry.txt. Ten candidates were scored against the judge
// brief (complete recipe; cookable as written; one memorable trick;
// single sentence; no vague padding) and the top four duelled
// pairwise with positions swapped. The winner's trick: bloomed
// gelatin gives a 10-minute garlic chicken stock instant tonkotsu
// body, no 12-hour pork boil needed tonight.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Bloom 1 tsp gelatin in water, melt it into 600ml 10-min garlic chicken stock for instant tonkotsu body, add 2 tbsp soy tare, cook noodles 90 sec, top with a 6-min egg, pickled ginger and scallions.";

const MAX_CHARS = 200;
if (recipe.length < 1 || recipe.length > MAX_CHARS) {
  throw new Error(`recipe must be 1-${MAX_CHARS} characters, got ${recipe.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(`${recipe.length} characters`);
console.log(recipe);
