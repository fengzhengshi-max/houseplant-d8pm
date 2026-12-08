import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Performance review: watering - enthusiastic but random; light - I get the good window while you take the guilt; overall I survive on spite and one heroic soak a month. Grade: B-minus, mostly alive.";

if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
console.log(line);
