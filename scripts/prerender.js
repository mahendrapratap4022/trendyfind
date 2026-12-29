// Runs after `vite build`. Writes a real HTML file for every page, plus
// 404.html, sitemap.xml and robots.txt.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const server = path.resolve("node_modules/.prerender/entry-server.js");
const { allPaths, getSeo, headHtml, render } = await import(pathToFileURL(server).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const root = '<div id="root"></div>';
const marker = /<!--seo-->[\s\S]*<!--\/seo-->/;
if (!template.includes(root) || !marker.test(template)) throw new Error("index.html is missing the root or seo markers");

const page = (url) =>
  template.replace(marker, () => headHtml(getSeo(url))).replace(root, () => `<div id="root">${render(url)}</div>`);

for (const url of allPaths) {
  const dir = path.join(dist, url);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(url));
}
fs.writeFileSync(path.join(dist, "404.html"), page("/404"));

const listed = allPaths.map(getSeo).filter((s) => !s.noindex);
const origin = getSeo("/").jsonLd[0].url.replace(/\/$/, "");
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${listed
  .map((s) => `  <url><loc>${origin}${s.path}</loc>${s.type === "product" ? `<image:image><image:loc>${s.image}</image:loc></image:image>` : ""}</url>`)
  .join("\n")}
</urlset>
`
);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
console.log(`prerendered ${allPaths.length} pages, ${listed.length} in sitemap`);
