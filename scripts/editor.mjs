import { readFileSync, readdirSync } from "node:fs";
import writeGood from "write-good";
const openings = new Map();
for (const name of readdirSync("src/content/blog", { recursive: true }).filter(
  (n) => n.endsWith(".md"),
)) {
  const text = readFileSync("src/content/blog/" + name, "utf8")
    .replace(/^---[\s\S]*?\n---/, "")
    .replace(/^```[\s\S]*?^```/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
  const key = text.split(/\s+/).slice(0, 6).join(" ").toLowerCase();
  if (openings.has(key)) console.warn(name, "opens like", openings.get(key));
  openings.set(key, name);
  for (const item of writeGood(text)) console.log(name, item.reason);
  for (const p of text.split(/\n\s*\n/)) {
    if (p.split(/\s+/).length > 95)
      console.log(name, "Long paragraph:", p.slice(0, 55));
    if (
      /game.chang|delve into|cutting.edge|ever.evolving|unlock the|seamless|revolutionis|in conclusion|in today.s|embark on|next.level|tapestry/i.test(
        p,
      )
    )
      console.log(name, "Check stock phrasing:", p.slice(0, 85));
  }
}
