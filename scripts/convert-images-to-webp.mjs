import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");
const dimensionsPath = path.join(__dirname, "..", "src", "lib", "imageDimensions.json");

const RASTER_EXT = new Set([".jpg", ".jpeg", ".png", ".JPG", ".JPEG", ".PNG"]);

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (RASTER_EXT.has(path.extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

const dimensions = {};
let converted = 0;
let skipped = 0;

for (const filePath of walk(publicDir)) {
  const rel = "/" + path.relative(publicDir, filePath).replace(/\\/g, "/");
  const webpPath = filePath.replace(/\.(jpe?g|png)$/i, ".webp");
  const webpRel = rel.replace(/\.(jpe?g|png)$/i, ".webp");

  try {
    const meta = await sharp(filePath).metadata();
    dimensions[webpRel] = { width: meta.width, height: meta.height };

    const srcStat = fs.statSync(filePath);
    const needsConvert =
      !fs.existsSync(webpPath) ||
      fs.statSync(webpPath).mtimeMs < srcStat.mtimeMs;

    if (needsConvert) {
      await sharp(filePath).webp({ quality: 82, effort: 4 }).toFile(webpPath);
      converted++;
      console.log(`Converted: ${rel} -> ${webpRel}`);
    } else {
      skipped++;
    }
  } catch (err) {
    console.error(`Failed: ${rel}`, err.message);
  }
}

fs.mkdirSync(path.dirname(dimensionsPath), { recursive: true });
fs.writeFileSync(dimensionsPath, JSON.stringify(dimensions, null, 2));
console.log(`\nDone. Converted: ${converted}, skipped: ${skipped}, dimensions: ${Object.keys(dimensions).length}`);
