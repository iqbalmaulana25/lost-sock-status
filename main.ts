// Funniest Lost Sock Status Update
// Writes one lost sock's status update to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 47 behind the dryer. The lint is lovely, the wifi is terrible, and I have eloped with a dust bunny. Don't wait up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
