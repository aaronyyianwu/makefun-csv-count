import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Count CSV fields per line with the brief's scanner: a double-quote
// toggles the in-quotes flag, except a doubled double-quote inside
// quotes is one literal quote; commas outside quotes separate fields.
const name = readdirSync("/input").find((f) => f.endsWith(".in")) as string;
const data = readFileSync("/input/" + name);
const counts: number[] = [];
let fields = 1;
let inQuotes = false;
let sawAny = false;
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  sawAny = true;
  if (b === 10) {
    counts.push(fields);
    fields = 1;
    inQuotes = false;
  } else if (b === 34) {
    if (inQuotes && data[i + 1] === 34) {
      i++; // doubled quote inside quotes: literal, flag stays on
    } else {
      inQuotes = !inQuotes;
    }
  } else if (b === 44 && !inQuotes) {
    fields++;
  }
}
// A final line without a trailing newline still counts.
if (sawAny && data[data.length - 1] !== 10) {
  counts.push(fields);
}
writeFileSync(
  "/output/" + name.slice(0, -3) + ".out",
  counts.map((n) => n + "\n").join("")
);
