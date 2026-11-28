import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sitemapPath = path.join(rootDir, 'products', 'scopeforge', 'dist', 'sitemap-0.xml');

let xml = '';
try {
  const liveRes = await fetch('https://scopeforge.app/sitemap-0.xml', { signal: AbortSignal.timeout(10000) });
  if (liveRes.ok) {
    xml = await liveRes.text();
  }
} catch {
  // Fallback to local build artifact when offline
}

if (!xml) {
  if (!fs.existsSync(sitemapPath)) {
    console.error(`Live sitemap unavailable and local sitemap not found at ${sitemapPath}.`);
    process.exit(1);
  }
  xml = fs.readFileSync(sitemapPath, 'utf8');
}
const urlList = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());

if (urlList.length === 0) {
  console.error('No URLs found in sitemap-0.xml');
  process.exit(1);
}

const key = '8f3c2a9d4e7b1056a2c4f8e1d9b37620';
const payload = {
  host: 'scopeforge.app',
  key,
  keyLocation: `https://scopeforge.app/${key}.txt`,
  urlList,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

const text = await res.text();
console.log(`IndexNow response: HTTP ${res.status} (${urlList.length} URLs submitted)`);
if (text) console.log(text);

if (!res.ok) {
  process.exit(1);
}
