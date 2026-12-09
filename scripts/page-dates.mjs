// Writes src/lib/page-dates.json: for each sitemap route, the date of the
// last git commit that touched the files that make up that page.
// Vercel builds do not include git history, so the dates are generated
// here and committed. Run after committing page changes:
//   node scripts/page-dates.mjs && git add src/lib/page-dates.json
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { ROUTES } from "./routes.mjs";

const dates = {};
for (const [route, files] of Object.entries(ROUTES)) {
  const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim();
  if (!out) throw new Error(`No commit found for ${route}; commit the page first.`);
  dates[route] = out;
}
writeFileSync("src/lib/page-dates.json", JSON.stringify(dates, null, 2) + "\n");
console.log(dates);
