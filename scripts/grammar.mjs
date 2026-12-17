import fs from "node:fs";
import { spawnSync } from "node:child_process";
const jar = process.env.LT_JAR;
if (!jar || !fs.existsSync(jar))
  throw Error(
    "Set LT_JAR to the local LanguageTool command-line JAR. See README.",
  );
const files = fs.readdirSync("reports/copy").filter((x) => x.endsWith(".md"));
const body = files
  .map(
    (f) => "File " + f + "\n\n" + fs.readFileSync("reports/copy/" + f, "utf8"),
  )
  .join("\n\n");
fs.writeFileSync("reports/prose.txt", body);
const r = spawnSync(
  "java",
  [
    "-Xmx750m",
    "-jar",
    jar,
    "-l",
    "en-NZ",
    "--disable",
    "MORFOLOGIK_RULE_EN_NZ,WHITESPACE_RULE",
    "reports/prose.txt",
  ],
  { encoding: "utf8" },
);
fs.writeFileSync("reports/grammar.txt", r.stdout || "");
if (r.status !== 0) throw Error(r.stderr);
console.log("Review reports/grammar.txt");
