import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ANSWER =
  "hotfix: agent refunded $4900 on a $49 kettle. 4900 was the order number. the customer is asking if we take returns from other stores";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_OUTPUT ||
  "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ANSWER, "utf8");

// Self-check: read back from the output dir and verify byte-exact.
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== ANSWER) {
  throw new Error("entry.txt mismatch after write");
}
if (back.length !== 132) {
  throw new Error("entry.txt must be 132 characters, got " + back.length);
}
