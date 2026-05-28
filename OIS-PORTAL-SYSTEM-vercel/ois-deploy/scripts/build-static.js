const fs   = require("fs");
const path = require("path");

const root   = path.resolve(__dirname, "..");
const outDir = path.join(root, "dist");

const entries = [
  "index.html",
  "client.html",
  "unified-search-updated.html",
  "logo.png",
  "4cm.png",
  "css",
  "js",
  "pages",
  "data",
  "api",          // ← Vercel serverless functions
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const entry of entries) {
  const source      = path.join(root, entry);
  const destination = path.join(outDir, entry);
  if (!fs.existsSync(source)) {
    console.warn(`⚠ Skipping missing entry: ${entry}`);
    continue;
  }
  fs.cpSync(source, destination, { recursive: true });
  console.log(`✓ Copied ${entry}`);
}

console.log(`\n✅ Static site built → ${path.relative(root, outDir)}/`);
