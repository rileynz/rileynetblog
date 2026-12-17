import fs from "node:fs";
import { spawnSync } from "node:child_process";
import writeGood from "write-good";
const files = fs
  .readdirSync("reports/copy")
  .filter((f) => f.endsWith(".md"))
  .map((f) => "reports/copy/" + f);
if (!files.length) throw Error("Run the page audit first");
const run = (name, args, output = name + ".txt") => {
  const pkg = JSON.parse(
    fs.readFileSync("node_modules/" + name + "/package.json", "utf8"),
  );
  const entry =
    typeof pkg.bin === "string"
      ? pkg.bin
      : pkg.bin[name] || Object.values(pkg.bin)[0];
  const r = spawnSync(
    process.execPath,
    [fs.realpathSync("node_modules/" + name + "/" + entry), ...args],
    { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 },
  );
  fs.writeFileSync("reports/" + output, (r.stdout || "") + (r.stderr || ""));
  if (
    ![0, 1].includes(r.status) ||
    !r.stdout?.trim() ||
    /ERR_MODULE|SyntaxError|TypeError|Cannot find module/.test(r.stderr)
  )
    throw Error("Inspect " + output + " " + r.stderr);
  console.log(
    name,
    r.status === 0 ? "complete" : "review suggestions in " + output,
  );
};
run("ai-slop-linter", files);
run("dislop", ["check", "--no-llm", ...files]);
run("slopless", files, "slopless.json");
const rows = JSON.parse(fs.readFileSync("reports/slopless.json", "utf8"));
fs.writeFileSync(
  "reports/phrasing.txt",
  rows
    .flatMap((r) =>
      r.messages.map(
        (m) =>
          r.filePath.split(/[\\/]/).at(-1) +
          ":" +
          m.line +
          " " +
          m.ruleId +
          " " +
          m.message,
      ),
    )
    .join("\n"),
);
fs.writeFileSync(
  "reports/write-good.txt",
  files
    .flatMap((file) =>
      writeGood(fs.readFileSync(file, "utf8")).map(
        (i) => file + " " + i.reason,
      ),
    )
    .join("\n"),
);
