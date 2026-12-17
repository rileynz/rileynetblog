import { preview } from "astro";
import { chromium } from "playwright";
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const host = "https://blog.rileynet.stream";
const paths = [
  ...readFileSync("dist/sitemap-0.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
].map((m) => new URL(m[1]).pathname);
const server = await preview({ server: { host: "127.0.0.1", port: 4531 } });
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  const page = await browser.newPage();
  const errors = [];
  const check = (ok, msg) => {
    if (!ok) errors.push(msg);
  };
  const go = (path) => page.goto("http://127.0.0.1:4531" + path);
  page.on("pageerror", (e) => errors.push(e.message));
  const ids = new Map(),
    links = [];
  for (const path of [...paths, "/search/", "/404.html"]) {
    await go(path);
    const canonical = await page
      .locator("link[rel=canonical]")
      .getAttribute("href");
    if (paths.includes(path))
      check(canonical === host + path, "canonical " + path);
    const graph = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent(),
    )["@graph"];
    const id = host + "/#riley-bylsma";
    check(
      graph.some(
        (x) =>
          x["@id"] === id && x.sameAs.includes("https://github.com/rileynz"),
      ),
      path + " author",
    );
    if (path === "/about/")
      check(
        graph.some(
          (x) => x["@type"] === "ProfilePage" && x.mainEntity["@id"] === id,
        ),
        "profile",
      );
    if (path.startsWith("/blog/") && path != "/blog/")
      check(
        graph.some(
          (x) => x["@type"] === "BlogPosting" && x.author["@id"] === id,
        ),
        path + " byline",
      );
    ids.set(
      path,
      await page.locator("[id]").evaluateAll((els) => els.map((e) => e.id)),
    );
    links.push(
      ...(await page
        .locator("a[href],img[src]")
        .evaluateAll((els) => els.map((e) => e.href || e.src))),
    );
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const issues = await page.evaluate(async () =>
      (await window.axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
    );
    if (issues.length) errors.push(path + " " + JSON.stringify(issues));
    for (const width of [320, 390, 820, 1366]) {
      await page.setViewportSize({ width, height: 840 });
      check(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path + " overflow " + width,
      );
    }
    if (process.env.SHOTS && path === "/")
      await page.screenshot({ path: process.env.SHOTS });
  }
  for (const url of new Set(links)) {
    const u = new URL(url);
    if (!["127.0.0.1", new URL(host).hostname].includes(u.hostname)) continue;
    check(
      ids.has(u.pathname) || existsSync("dist" + u.pathname),
      "missing " + url,
    );
    if (u.hash)
      check(
        ids.get(u.pathname)?.includes(decodeURIComponent(u.hash.slice(1))),
        "anchor " + url,
      );
  }
  await go("/projects/");
  await go("/lab/");
  await page.fill("#q", "R730");
  assert.ok((await page.locator(".item:visible").count()) > 0);
  await go("/blog/");
  await page.fill("#q", "doesnotexist");
  assert.ok(await page.isVisible("#none"));
  await go("/search/?q=Arista");
  await page.waitForSelector(".pagefind-ui__result-link", { timeout: 8000 });
  console.log(paths.length, "sitemap pages tested");
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  await server.stop();
}
