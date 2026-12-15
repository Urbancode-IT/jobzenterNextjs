import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..", "src");

const SKIP_FILES = new Set([
  "quizData.js",
  "problemsData.js",
  "ProblemDetail.jsx",
]);

const EXT_PATTERN = /\.(jpe?g|png)(?=["'`)])/gi;

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(jsx?|tsx?|css)$/.test(entry.name)) out.push(full);
  }
  return out;
}

function toWebp(match) {
  return match.replace(/\.(jpe?g|png)$/i, ".webp");
}

let updated = 0;
for (const filePath of walk(root)) {
  if (SKIP_FILES.has(path.basename(filePath))) continue;
  const original = fs.readFileSync(filePath, "utf8");
  const next = original.replace(EXT_PATTERN, toWebp);
  if (next !== original) {
    fs.writeFileSync(filePath, next, "utf8");
    updated++;
    console.log("Updated paths:", path.relative(root, filePath));
  }
}

console.log(`\nPath updates complete: ${updated} files`);
