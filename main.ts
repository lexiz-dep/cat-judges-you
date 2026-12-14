// One line, in the cat's own voice, on why the cat silently judges you.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "You bought me a $90 tree house, then sat in a cardboard box of your own making called 'rent' — and you're proud of the view.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log("chars:", line.length);
