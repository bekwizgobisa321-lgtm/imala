import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const names = [
  "SearchBar",
  "StatusPill",
  "DepartureRow",
  "SummaryStrip",
  "BeforeYouGoCard",
  "EmptyState",
  "BoardSkeleton",
];

// Check everything first, so nothing is left half-moved
const missing = names.filter((n) => !existsSync(`src/components/ui/${n}.tsx`));
if (missing.length) {
  console.error("Nothing moved. Not found in src/components/ui:", missing.join(", "));
  process.exit(1);
}

mkdirSync("src/components/board", { recursive: true });
for (const n of names) {
  execFileSync("git", ["mv", `src/components/ui/${n}.tsx`, `src/components/board/${n}.tsx`]);
}

const boardImport = new RegExp(
  `(from\\s+)(["'])(?:@/|\\.)[^"'\\n]*?/(${names.join("|")})\\2`,
  "g",
);

let updated = 0;
for (const entry of readdirSync("src", { recursive: true })) {
  if (!/\.tsx?$/.test(entry)) continue;
  const file = join("src", entry);
  const before = readFileSync(file, "utf8");

  // 1. Point imports of the moved components at components/board
  let after = before.replace(boardImport, "$1$2@/components/board/$3$2");

  // 2. Moved files that imported a neighbour such as "./button" still need components/ui
  if (names.some((n) => file === join("src", "components", "board", `${n}.tsx`))) {
    after = after.replace(/(from\s+)(["'])\.\/([^"'\n]+)\2/g, "$1$2@/components/ui/$3$2");
  }

  if (after !== before) {
    writeFileSync(file, after);
    updated += 1;
    console.log("updated imports:", file);
  }
}
console.log(`Moved ${names.length} files, updated ${updated}.`);