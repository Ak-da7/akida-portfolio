import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync("script.js", "utf8");
const assetPattern = /public\/assets\/portfolio\/[A-Za-z0-9_.\/()\-\u4e00-\u9fff ]+?\.(?:png|jpg|JPG|jpeg|mp4|mov)/g;
const paths = [...source.matchAll(assetPattern)].map((match) => match[0]);

const missing = [...new Set(paths)].filter((assetPath) => !fs.existsSync(assetPath));
if (missing.length) {
  console.error("Missing assets:");
  for (const assetPath of missing) console.error(`- ${assetPath}`);
  process.exit(1);
}

const largeFiles = [];
for (const assetPath of paths) {
  const size = fs.statSync(assetPath).size;
  if (size > 100 * 1024 * 1024) {
    largeFiles.push({ assetPath, size });
  }
}

if (largeFiles.length) {
  console.error("Assets over GitHub's 100MB file limit:");
  for (const file of largeFiles) {
    console.error(`- ${file.assetPath} (${(file.size / 1024 / 1024).toFixed(1)}MB)`);
  }
  process.exit(1);
}

console.log(`Checked ${new Set(paths).size} referenced portfolio assets.`);

const webVideoDir = "public/assets/portfolio/videos-web";
if (fs.existsSync(webVideoDir)) {
  const entries = fs.readdirSync(webVideoDir)
    .filter((file) => file.endsWith(".mp4"))
    .map((file) => {
      const fullPath = path.join(webVideoDir, file);
      return `${file}: ${(fs.statSync(fullPath).size / 1024 / 1024).toFixed(1)}MB`;
    });
  console.log(entries.join("\n"));
}
