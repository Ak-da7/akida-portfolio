import { access, readFile } from "node:fs/promises";

const required = [
  "index.html",
  "styles.css",
  "script.js",
  "public/assets/portfolio/drip.png",
  "public/assets/portfolio/nanyang.png",
  "public/assets/portfolio/guobao.png",
  "public/assets/portfolio/photography.JPG",
  "public/assets/portfolio/lvguang.png",
  "public/assets/portfolio/yiyue.JPG",
  "public/assets/portfolio/kiosk.png",
  "public/assets/portfolio/choose-your-virson.png"
];

await Promise.all(required.map((file) => access(file)));

const html = await readFile("index.html", "utf8");
const css = await readFile("styles.css", "utf8");
const js = await readFile("script.js", "utf8");

for (const token of ["data-title", "data-film-list", "data-menu-toggle", "data-page"]) {
  if (!html.includes(token)) throw new Error(`Missing HTML hook: ${token}`);
}

for (const token of [".ticket", ".film-meta", ".video-placeholder", ".page-view", "@media"]) {
  if (!css.includes(token)) throw new Error(`Missing CSS block: ${token}`);
}

for (const title of ["DRIP", "CHOOSE YOUR VIRSON", "work-panel__cover", "openPage"]) {
  if (!js.includes(title)) throw new Error(`Missing film data: ${title}`);
}

console.log("AKIDA portfolio placeholder site verification passed.");
