import fs from "node:fs";
import assert from "node:assert/strict";
const rows = JSON.parse(fs.readFileSync("reports/slopless.json", "utf8"));
const errors = rows.flatMap((r) =>
  r.messages
    .filter((m) =>
      /boilerplate-framing|prohibited-phrases|negation-reframe|universalizing-claims/.test(
        m.ruleId,
      ),
    )
    .map((m) => [r.filePath, m.message]),
);
assert.deepEqual(
  errors,
  [],
  "Rewrite the flagged passages. See reports/phrasing.txt",
);
const copy = fs.readFileSync("reports/ai-slop-linter.txt", "utf8");
if (/\d+:\d+\s+error\s+/.test(copy))
  throw Error("Inspect reports/ai-slop-linter.txt for wording to revise.");
console.log(
  "Editorial gate passed. Read the remaining suggestions before publishing.",
);
