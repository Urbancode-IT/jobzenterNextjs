import fs from "fs";
import path from "path";

const root = path.join(process.cwd(), "src");

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name.endsWith(".css")) files.push(full);
  }
  return files;
}

/** Remove leftover keyframe tails after a broken dedupe pass. */
const orphanPatterns = [
  /\r?\n100% \{\s*background-position:\s*0% center(?:;\s*opacity:\s*1)?;\s*\}\r?\n\}\r?\n/g,
  /\r?\n100% \{\r?\n\s*background-position:\s*0% center;\r?\n\s*\}\r?\n\}\r?\n/g,
  /\/\* -+\s*\*\/\s*\r?\n\/\* HEADING GRADIENT COLOR SWEEP[\s\S]*?\*\/\s*\r?\n\/\* -+\s*\*\/\s*\r?\n\s*100% \{[\s\S]*?\}\r?\n\}\r?\n/g,
];

/** Standalone duplicate .title-sweep + gradientSweep (not compound selectors). */
const standaloneTitleSweep =
  /^\.title-sweep\s*\{[\s\S]*?animation:\s*gradientSweep[\s\S]*?\}\s*@keyframes gradientSweep\s*\{[\s\S]*?\}\s*(\r?\n|$)/gm;

let fixed = 0;
for (const file of walk(root)) {
  let content = fs.readFileSync(file, "utf8");
  const before = content;
  const rel = path.relative(root, file).replace(/\\/g, "/");

  for (const pattern of orphanPatterns) {
    content = content.replace(pattern, "\n");
  }

  content = content.replace(
    /^100% \{\s*background-position:\s*0% center(?:;\s*opacity:\s*1)?;\s*\}\s*\}\s*\n/,
    ""
  );

  // Never strip global title-sweep definitions from globals.css.
  if (rel !== "app/globals.css") {
    content = content.replace(standaloneTitleSweep, "");
  }

  if (content !== before) {
    fs.writeFileSync(file, content);
    console.log("fixed:", path.relative(process.cwd(), file));
    fixed++;
  }
}

console.log(`Done. Fixed ${fixed} file(s).`);
