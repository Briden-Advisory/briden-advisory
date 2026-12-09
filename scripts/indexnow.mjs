// Submits the URLs that changed in a production deploy to IndexNow
// (https://www.indexnow.org), a free protocol used by Bing and others.
//
//   node scripts/indexnow.mjs <from-sha> <to-sha> [--dry-run]
//
// Only pages whose source files (see scripts/routes.mjs) changed between
// the two commits are submitted, never the whole site. Each URL is checked
// on the live site first, and only URLs that return 200 are sent. Needs
// the full git history, so run it from a full clone, for example the
// GitHub Actions workflow in docs/indexnow-workflow.yml.
import { execFileSync } from "node:child_process";
import { ROUTES } from "./routes.mjs";

const SITE = "https://bridenadvisory.com";
const HOST = "bridenadvisory.com";
// Public key; the same value is served at /<key>.txt from public/.
const KEY = "b580d18df07ec21fb83c25bc693c31cb";
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const [from, to] = args.filter((arg) => !arg.startsWith("--"));
if (!from || !to) {
  console.error("Usage: node scripts/indexnow.mjs <from-sha> <to-sha> [--dry-run]");
  process.exit(1);
}

const changedFiles = new Set(
  execFileSync("git", ["diff", "--name-only", `${from}...${to}`], { encoding: "utf8" })
    .split("\n")
    .filter(Boolean),
);

const changedRoutes = Object.entries(ROUTES)
  .filter(([, files]) => files.some((file) => changedFiles.has(file)))
  .map(([route]) => route);

if (changedRoutes.length === 0) {
  console.log("IndexNow: no page content changed; nothing to submit.");
  process.exit(0);
}

const urls = [];
for (const route of changedRoutes) {
  const url = route === "/" ? SITE : `${SITE}${route}`;
  const res = await fetch(url, { method: "HEAD", redirect: "manual" });
  if (res.status === 200) urls.push(url);
  else console.log(`IndexNow: skipping ${url} (live status ${res.status}).`);
}

if (urls.length === 0) {
  console.log("IndexNow: no changed URL is live yet; nothing to submit.");
  process.exit(0);
}

const body = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls };
console.log(`IndexNow: ${dryRun ? "would submit" : "submitting"} ${urls.length} URL(s):\n${urls.join("\n")}`);
if (dryRun) process.exit(0);

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});
// 200 and 202 mean accepted. Anything else is reported but does not fail
// the deploy; the sitemap still lists every page.
console.log(`IndexNow: response ${res.status} ${await res.text()}`.trim());
