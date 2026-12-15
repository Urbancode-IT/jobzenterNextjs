import fs from "fs";
import * as Bs from "react-icons/bs";

const iconList = fs
  .readFileSync("scripts/bi-icons-used.txt", "utf8")
  .trim()
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean);

const toPascal = (s) =>
  s.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("");

const imports = new Set();
const mapEntries = [];
const missing = [];

const specialCases = {
  "grid-3x3": "BsGrid3X3",
  "filetype-ts": "BsFiletypeTsx",
};

for (const bi of iconList) {
  const key = bi.replace(/^bi-/, "");
  const comp = specialCases[key] || `Bs${toPascal(key)}`;
  if (!Bs[comp]) {
    missing.push(`${key} -> ${comp}`);
    continue;
  }
  imports.add(comp);
  mapEntries.push(`  "${key}": ${comp},`);
}

if (missing.length) {
  console.error("Missing icons:\n", missing.join("\n"));
  process.exit(1);
}

const output = `/* Auto-generated Bootstrap Icon -> react-icons/bs map */
import {
${[...imports].sort().map((name) => `  ${name},`).join("\n")}
} from "react-icons/bs";

export const biIconMap = {
${mapEntries.join("\n")}
};
`;

fs.writeFileSync("src/lib/biIconMap.js", output);
console.log(`Generated ${mapEntries.length} icon mappings.`);
