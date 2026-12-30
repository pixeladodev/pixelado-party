// Static output: GitHub Pages serves files only, so the versioned 0.2.x URLs are real copies of the unversioned
// current guide (internal links stay unversioned). Their <head> points canonical/hreflang links at the versioned
// URLs, and the sitemap lists the canonical pages only.
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const siteDir = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(siteDir, 'dist');
const SITE = 'https://party.pixelado.dev';
const VERSION = '0.2.x';

const walkHtml = (dir, files = []) => {
  if (!existsSync(dir)) return files;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, files);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
};

// Copy the unversioned current guide to the versioned canonical URLs (/0.2.x/guide and /es/0.2.x/guide).
for (const [from, to] of [
  [join(dist, 'guide'), join(dist, VERSION, 'guide')],
  [join(dist, 'es', 'guide'), join(dist, 'es', VERSION, 'guide')],
]) {
  if (!existsSync(from)) throw new Error(`Missing built guide: ${from}`);
  rmSync(to, { recursive: true, force: true });
  cpSync(from, to, { recursive: true });
}

// Point canonical, hreflang and og:url in <head> at the versioned URLs, on the unversioned pages and the copies.
const rewriteHeadUrls = (html) => {
  const end = html.indexOf('</head>');
  if (end < 0) return html;
  const head = html
    .slice(0, end)
    .replaceAll(`${SITE}/es/guide`, `${SITE}/es/${VERSION}/guide`)
    .replaceAll(`${SITE}/guide`, `${SITE}/${VERSION}/guide`);
  return head + html.slice(end);
};

for (const file of [
  ...walkHtml(join(dist, 'guide')),
  ...walkHtml(join(dist, 'es', 'guide')),
  ...walkHtml(join(dist, VERSION, 'guide')),
  ...walkHtml(join(dist, 'es', VERSION, 'guide')),
]) {
  writeFileSync(file, rewriteHeadUrls(readFileSync(file, 'utf8')));
}

// The sitemap lists canonical pages only: map the unversioned current pages to their versioned copies, drop the
// legacy redirect URLs, and remove duplicates.
const sitemap = join(dist, 'sitemap-0.xml');
if (existsSync(sitemap)) {
  const xml = readFileSync(sitemap, 'utf8');
  const canonical = (url) => {
    if (!url.startsWith(SITE)) return url;
    const path = url.slice(SITE.length);
    if (path === '/') return `${SITE}/${VERSION}/`;
    if (path === '/es/') return `${SITE}/es/${VERSION}/`;
    if (path === '/guide' || path.startsWith('/guide/')) return `${SITE}/${VERSION}${path}`;
    if (path === '/es/guide' || path.startsWith('/es/guide/')) return `${SITE}/es/${VERSION}${path.slice(3)}`;
    if (/^\/0\.2\.0(\/|$)/.test(path)) return null;
    return url;
  };
  const seen = new Set();
  const kept = [];
  for (const entry of xml.match(/<url>[\s\S]*?<\/url>/g) ?? []) {
    const loc = /<loc>([^<]+)<\/loc>/.exec(entry)?.[1];
    if (!loc) continue;
    const mapped = canonical(loc);
    if (!mapped || seen.has(mapped)) continue;
    seen.add(mapped);
    kept.push(entry.replace(`<loc>${loc}</loc>`, `<loc>${mapped}</loc>`));
  }
  const start = xml.indexOf('<url>');
  const end = xml.lastIndexOf('</url>');
  if (start >= 0 && end >= 0) {
    writeFileSync(sitemap, xml.slice(0, start) + kept.join('') + xml.slice(end + '</url>'.length));
  }
}
