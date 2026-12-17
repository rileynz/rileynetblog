import http from "node:http";
import path from "node:path";
import fs from "node:fs";
const root = path.resolve("dist");
const port = Number(process.env.PORT || 4173);
http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const file = path.resolve(
      root,
      "." + url.pathname + (url.pathname.endsWith("/") ? "index.html" : ""),
    );
    if (
      !file.startsWith(root + path.sep) ||
      !fs.existsSync(file) ||
      !fs.statSync(file).isFile()
    ) {
      res.writeHead(404);
      res.end("Missing page");
      return;
    }
    res.setHeader(
      "Content-Type",
      {
        html: "text/html; charset=utf-8",
        css: "text/css",
        js: "text/javascript",
        mjs: "text/javascript",
        webp: "image/webp",
        png: "image/png",
        jpg: "image/jpeg",
        woff2: "font/woff2",
        pdf: "application/pdf",
        svg: "image/svg+xml",
        xml: "application/xml",
        wasm: "application/wasm",
        csv: "text/csv",
      }[path.extname(file).slice(1)] || "application/octet-stream",
    );
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port));
