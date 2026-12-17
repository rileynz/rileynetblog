import fs from "node:fs";
import sharp from "sharp";
import { parseHTML } from "linkedom";
for (const path of fs
  .readdirSync("dist/blog", { recursive: true })
  .map((s) => s.replaceAll("\\", "/"))
  .filter((s) => s.endsWith("/index.html"))) {
  const { document } = parseHTML(fs.readFileSync("dist/blog/" + path, "utf8"));
  if (!document.querySelector("article")) continue;
  const title = document.querySelector("h1").textContent;
  const lines = [""];
  for (const word of title.split(" ")) {
    if ((lines.at(-1) + word).length > 24) lines.push("");
    lines[lines.length - 1] += word + " ";
  }
  const svg =
    '<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#092746"/><g font-family="DejaVu Sans,sans-serif" fill="#fff"><text x="60" y="84" font-size="32">Riley Bylsma   /   RileyNet</text>' +
    lines
      .slice(0, 5)
      .map(
        (s, i) =>
          '<text x="60" y="' +
          (197 + i * 68) +
          '" font-size="49" font-weight="bold">' +
          s.replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
          "</text>",
      )
      .join("") +
    '<text x="60" y="568" font-size="28">blog.rileynet.stream</text></g></svg>';
  const out = "dist/social/" + path.slice(0, -11) + ".png";
  fs.mkdirSync(out.slice(0, out.lastIndexOf("/")), { recursive: true });
  await sharp(Buffer.from(svg))
    .composite([
      {
        input: await sharp("public/images/rack-640.webp")
          .resize(350, 630)
          .png()
          .toBuffer(),
        left: 850,
        top: 0,
      },
    ])
    .png()
    .toFile(out);
}
