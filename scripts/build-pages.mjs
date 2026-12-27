// Static build for GitHub Pages.
//
// GitHub Pages only serves files, so the server-only parts are set aside during
// the build and restored afterwards:
//   - src/proxy.ts        (locale redirect)      → replaced by out/index.html redirect
//   - src/app/api/        (contact form endpoint) → form shows "not delivered" in demo mode
//   - Segment options that differ between modes are patched for the static build
//     only and restored afterwards: `instant` (Cache Components only) is commented
//     out, and `dynamic = "force-static"` (required by export, rejected by Cache
//     Components) is added to robots, sitemap and the OG image.
//
// Usage: NEXT_PUBLIC_BASE_PATH=/veyra-website NEXT_PUBLIC_SITE_URL=https://user.github.io/veyra-website node scripts/build-pages.mjs
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const stash = join(root, ".pages-stash");
const moved = [
  ["src/proxy.ts", "proxy.ts"],
  ["src/app/api", "api"],
];

rmSync(stash, { recursive: true, force: true });
mkdirSync(stash, { recursive: true });

const INSTANT = "export const instant = false;";
const FORCE_STATIC = '\nexport const dynamic = "force-static";\n';
const patches = [
  ["src/app/[lang]/services/[slug]/page.tsx", (t) => t.replace(INSTANT, `// ${INSTANT} (static export)`)],
  ["src/app/[lang]/work/[slug]/page.tsx", (t) => t.replace(INSTANT, `// ${INSTANT} (static export)`)],
  ["src/app/[lang]/blog/[category]/page.tsx", (t) => t.replace(INSTANT, `// ${INSTANT} (static export)`)],
  ["src/app/[lang]/blog/[category]/[slug]/page.tsx", (t) => t.replace(INSTANT, `// ${INSTANT} (static export)`)],
  ["src/app/robots.ts", (t) => t + FORCE_STATIC],
  ["src/app/sitemap.ts", (t) => t + FORCE_STATIC],
  ["src/app/[lang]/opengraph-image.tsx", (t) => t + FORCE_STATIC],
];
const originals = new Map();

const restore = () => {
  for (const [file, text] of originals) writeFileSync(join(root, file), text);
  for (const [from, to] of moved) {
    if (existsSync(join(stash, to))) renameSync(join(stash, to), join(root, from));
  }
  rmSync(stash, { recursive: true, force: true });
};

try {
  for (const [from, to] of moved) {
    if (existsSync(join(root, from))) renameSync(join(root, from), join(stash, to));
  }
  for (const [file, transform] of patches) {
    const text = readFileSync(join(root, file), "utf8");
    originals.set(file, text);
    writeFileSync(join(root, file), transform(text));
  }
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "true", NEXT_PUBLIC_STATIC_DEMO: "true" },
  });
} finally {
  restore();
}

// Root page: pick the visitor's language (published locales) and redirect.
const locales = ["en", "hy", "ru", "fa"];
writeFileSync(
  join(root, "out", "index.html"),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>PIXORA — We Build Brands.</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<link rel="canonical" href="./en/"><meta http-equiv="refresh" content="0; url=./en/">
<script>(function(){var l=${JSON.stringify(locales)};var p=(navigator.languages||[navigator.language||"en"]).map(function(x){return String(x).toLowerCase().split("-")[0]});for(var i=0;i<p.length;i++){if(l.indexOf(p[i])>-1){location.replace("./"+p[i]+"/");return}}location.replace("./en/")})();</script>
</head><body style="background:#0b0b0c;color:#f1ede6;font-family:sans-serif"><a href="./en/">PIXORA</a></body></html>`,
);
// GitHub Pages runs Jekyll by default, which hides the "_next" folder.
writeFileSync(join(root, "out", ".nojekyll"), "");
console.log("\nStatic site ready in ./out");
