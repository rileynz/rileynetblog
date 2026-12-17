import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import {
  PATTERNS,
  buildPageEvaluateScript,
  assembleScanResult,
} from "slop-detect-core";
import { parseHTML } from "linkedom";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
const files = fs
  .readdirSync("dist", { recursive: true })
  .map((x) => x.replaceAll("\\", "/"))
  .filter((x) => x.endsWith(".html"));
const host = new URL(
  parseHTML(fs.readFileSync("dist/index.html", "utf8")).document.querySelector(
    "link[rel=canonical]",
  ).href,
).host;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN,
});
const page = await browser.newPage();
const errors = [],
  review = [],
  starts = new Map(),
  stats = [];
const dir = "reports";
fs.mkdirSync(dir + "/copy", { recursive: true });
fs.rmSync(dir + "/copy", { recursive: true, force: true });
fs.mkdirSync(dir + "/copy");
const roots = { [host]: "dist" };
if (process.env.SUITE)
  for (const k of ["blog", "main", "docs", "tools"])
    roots[(k === "main" ? "" : k + ".") + "rileynet.stream"] =
      "../" + k + "/dist";
const lookup = (url) => {
  const u = new URL(url),
    root = roots[u.hostname];
  if (!root) return;
  const p = path.resolve(
    root,
    "." +
      decodeURIComponent(u.pathname) +
      (u.pathname.endsWith("/") ? "index.html" : ""),
  );
  return p.startsWith(path.resolve(root) + path.sep) ? p : undefined;
};
await page.route("**/*", async (route) => {
  const p = lookup(route.request().url());
  if (!p || !fs.existsSync(p)) return route.abort();
  return route.fulfill({
    path: p,
    headers: { "access-control-allow-origin": "*" },
  });
});
page.on("pageerror", (e) => errors.push(e.message));
const script = buildPageEvaluateScript(PATTERNS);
try {
  for (const file of files) {
    const url = "https://" + host + "/" + file.replace(/index\.html$/, "");
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    const data = await page.evaluate(() => {
      const main = document.querySelector("main");
      const get = (selector) => [...document.querySelectorAll(selector)];
      const cards = [
        ...main.querySelectorAll("article, section, li, div"),
      ].filter((el) => {
        const s = getComputedStyle(el);
        return (
          parseFloat(s.borderRadius) >= 12 &&
          el.offsetWidth >= 160 &&
          (s.boxShadow !== "none" ||
            s.borderTopWidth !== "0px" ||
            s.backgroundColor !== "rgba(0, 0, 0, 0)")
        );
      });
      const words = [...main.querySelectorAll("h1,h2,h3,p,figcaption,summary")]
        .filter(
          (el) =>
            !el.closest("nav,footer,pre") &&
            !el.matches(".meta,.crumb") &&
            !el.querySelector(".tag"),
        )
        .map((el) => el.innerText.trim().replace(/#$/, ""))
        .filter(Boolean);
      return {
        canonical: document.querySelector("link[rel=canonical]").href,
        h1: get("h1").length,
        words,
        cards: cards.length,
        links: get(
          'a[href],img[src],link[rel=icon],meta[property="og:image"]',
        ).map((a) => a.href?.baseVal || a.href || a.src || a.content),
        fonts: getComputedStyle(document.body).fontFamily,
        graph: JSON.parse(
          document.querySelector('script[type="application/ld+json"]')
            .textContent,
        )["@graph"],
        broken: get("img").filter((i) => i.complete && !i.naturalWidth).length,
      };
    });
    if (
      data.h1 !== 1 ||
      data.broken ||
      !data.graph.some(
        (x) => x["@id"] === "https://blog.rileynet.stream/#riley-bylsma",
      ) ||
      (!file.includes("404") && data.canonical !== url)
    )
      errors.push([file, "structure", data.h1, data.broken, data.canonical]);
    if (!data.fonts.includes("Public Sans") || data.cards > 4)
      errors.push([
        file,
        "type or repetitive card treatment",
        data.cards,
        data.fonts,
      ]);
    for (const l of data.links) {
      const p = lookup(l);
      if (!p) continue;
      if (!fs.existsSync(p)) {
        errors.push([file, "missing", l]);
        continue;
      }
      const hash = decodeURIComponent(new URL(l).hash.slice(1));
      if (
        hash &&
        p.endsWith(".html") &&
        !parseHTML(fs.readFileSync(p, "utf8")).document.getElementById(hash)
      )
        errors.push([file, "anchor", l]);
    }
    const text = data.words.join("\n\n");
    fs.writeFileSync(dir + "/copy/" + file.replaceAll("/", "-") + ".md", text);
    for (const word of data.words) {
      if (
        !file.startsWith("tags/") &&
        !["index.html", "blog/index.html"].includes(file) &&
        word.split(/\s+/).length > 16
      ) {
        const lead = word.toLowerCase().split(/\s+/).slice(0, 8).join(" ");
        if (starts.has(lead))
          review.push([file, "Similar opening", starts.get(lead), lead]);
        starts.set(lead, file);
      }
      if (
        /in today.s (?:digital|fast.paced)|unlock the (?:power|potential)|game.chang(?:er|ing)|delve into|lorem ipsum|as an ai|elevate your|revolutioni[zs]ing|ever.evolving landscape|cutting.edge solutions|here.s (?:your|the revised) (?:article|copy)|it.s worth noting that|it is important to note that/i.test(
          word,
        )
      )
        errors.push([file, "Remove stock wording", word]);
    }
    const raw = await page.evaluate(script);
    const res = assembleScanResult(raw, {
      url,
      finalUrl: page.url(),
      axes: ["design", "copy"],
      patterns: PATTERNS,
    });
    if (res.blocked) errors.push([file, "scan blocked", res.error]);
    fs.writeFileSync(
      dir + "/" + file.replaceAll("/", "-") + ".json",
      JSON.stringify(res, null, 2),
    );
    stats.push([file, res.unifiedScore, res.unifiedTier, res.unifiedGrade]);
    if (res.unifiedScore >= 30)
      errors.push([
        file,
        "Review repetitive layout or phrasing",
        res.unifiedScore,
      ]);
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const issues = await page.evaluate(async () =>
      (await window.axe.run()).violations.map((x) => [x.id, x.nodes[0].target]),
    );
    if (issues.length) errors.push([file, issues]);
    for (const width of [1366, 820, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        errors.push([file, "overflow", width]);
      if ([390, 1366].includes(width)) {
        const name = file.replaceAll("/", "-") + "-" + width + ".png",
          buf = await page.screenshot({ animations: "disabled" });
        fs.writeFileSync(dir + "/" + name, buf);
        if (process.argv.includes("--baseline")) {
          fs.mkdirSync("baseline", { recursive: true });
          fs.writeFileSync("baseline/" + name, buf);
        } else if (fs.existsSync("baseline/" + name)) {
          const a = PNG.sync.read(buf),
            b = PNG.sync.read(fs.readFileSync("baseline/" + name));
          if (
            pixelmatch(a.data, b.data, null, a.width, a.height, {
              threshold: 0.15,
            }) >
            a.width * a.height * 0.035
          )
            errors.push([file, "review screenshot change", width]);
        }
      }
    }
    if (file === "infrastructure/index.html") {
      await page.selectOption("#one", { index: 2 });
      if (
        !(await page
          .locator("#comparison")
          .innerText()
          .then((x) => x.includes("DL360")))
      )
        errors.push("comparison");
    }
    if (file === "index.html" && host === "docs.rileynet.stream") {
      await page.fill("#query", "VLAN");
      if ((await page.locator(".list li:visible").count()) !== 1)
        errors.push("guide filter");
    }
    if (await page.locator("[data-tool]").count()) {
      if (!(await page.locator("#answer dd").count()))
        errors.push([file, "no result"]);
      await page.click("button[type=reset]");
      await page.click("form button:first-of-type");
    }
  }
} finally {
  await browser.close();
}
fs.writeFileSync(
  dir + "/review.json",
  JSON.stringify({ stats, review, errors }, null, 2),
);
console.log(host, stats, review, errors);
if (errors.length) process.exitCode = 1;
