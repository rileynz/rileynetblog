// Rewrite only whole, unformatted sentences. Keep numbers, names and code intact.
import fs from "node:fs";
import assert from "node:assert/strict";
const safe = [
  [/^It (?:is|’s|'s) (?:important to note|worth noting) that /, ""],
  [/^In order to /, "To "],
  [/\bin order to\b/g, "to"],
  [/\bat this point in time\b/g, "now"],
  [/\bdue to the fact that\b/g, "because"],
  [/\bfor the purpose of\b/g, "for"],
  [/\bhas the ability to\b/g, "can"],
  [/\butili[sz]e\b/g, "use"],
  [/\ba large number of\b/g, "many"],
];
function tidy(s) {
  if (/[<>{}`_*#[\]\\]|https?:\/\//.test(s)) return s;
  const candidate = safe
    .reduce((v, [re, t]) => v.replace(re, t), s)
    .replace(/^[a-z]/, (c) =>
      /^It(?: |’s |'s )/.test(s) ? c.toUpperCase() : c,
    );
  if (!candidate.trim() || candidate === s) return s;
  const facts = (v) => v.match(/\b[\w.:-]*\d[\w.:-]*|\b[A-Z]{2,}\b/g);
  assert.deepEqual(facts(candidate), facts(s));
  return candidate;
}
function clean(s, md) {
  if (!md)
    return s.replace(
      /<(pre|code|script|style)\b[^>]*>[\s\S]*?<\/\1>|(<(?:p|li|figcaption)\b[^>]*>)([^<>]*)(<\/(?:p|li|figcaption)>)/gi,
      (all, skip, start, body, end) => (skip ? all : start + tidy(body) + end),
    );
  let fence = "",
    header = s.startsWith("---"),
    html = false;
  return s
    .split("\n")
    .map((line, i) => {
      if (header) {
        if (i > 0 && line.trim() === "---") header = false;
        return line;
      }
      const m = line.match(/^\s*(`{3,}|~{3,})/);
      if (m) {
        if (!fence) fence = m[1];
        else if (m[1].startsWith(fence)) fence = "";
        return line;
      }
      if (fence || /^\s/.test(line)) return line;
      if (/<(pre|code|script|style)\b/i.test(line)) html = true;
      if (html) {
        if (/<\/(pre|code|script|style)>/i.test(line)) html = false;
        return line;
      }
      return tidy(line);
    })
    .join("\n");
}
const sample =
  "It is worth noting that AS136137 has the ability to utilise 48 ports.";
assert.equal(clean(sample, true), "AS136137 can use 48 ports.");
assert.equal(
  clean("<p>" + sample + "</p>", false),
  "<p>AS136137 can use 48 ports.</p>",
);
for (const s of [
  "~~~\n" + sample + "\n~~~",
  "---\n" + sample + "\n---",
  "[utilise](/test)",
  "`utilise`",
])
  assert.equal(clean(s, true), s);
const apply = process.argv.includes("--apply");
for (const name of fs.readdirSync("src", { recursive: true })) {
  if (!/\.md$|\.astro$|pages\.mjs$/.test(name)) continue;
  const file = "src/" + name,
    s = fs.readFileSync(file, "utf8"),
    after = clean(s, name.endsWith(".md"));
  if (s === after) continue;
  const before = s.split("\n");
  after.split("\n").forEach((line, i) => {
    if (line !== before[i])
      console.log(file, i + 1, "\n- " + before[i] + "\n+ " + line);
  });
  if (apply) fs.writeFileSync(file, after);
}
console.log(
  apply
    ? "Edits applied. Inspect git diff before committing."
    : "Preview only. Run npm run clean:apply for the edits shown.",
);
// Restrict automatic style edits to standalone decorative declarations.
const simplify = (css) =>
  css
    .replace(
      /^([ \t]*)(?:backdrop-filter:\s*blur\([\d.]+px\)|text-shadow:\s*0\s+0\s+[\d.]+px\s+#[a-f0-9]{3,8});[ \t]*$/gim,
      "",
    )
    .replace(
      /^([ \t]*)background-image:\s*linear-gradient\([^;{}]*(?:#7c3aed|#8b5cf6|#a855f7)[^;{}]*\);[ \t]*$/gim,
      "$1background-image: none;",
    );
assert.equal(simplify("backdrop-filter: blur(20px);"), "");
for (const file of ["public/styles.css", "src/styles/global.css"]) {
  if (!fs.existsSync(file)) continue;
  const source = fs.readFileSync(file, "utf8"),
    updated = simplify(source);
  if (source === updated) continue;
  const lines = updated.split("\n");
  source.split("\n").forEach((line, i) => {
    if (line !== lines[i]) console.log(file, i + 1, "-", line, "+", lines[i]);
  });
  if (apply) fs.writeFileSync(file, updated);
}
