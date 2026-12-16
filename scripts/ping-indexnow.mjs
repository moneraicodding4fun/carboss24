/**
 * Instant IndexNow submission script for CarBoss (wulkanizacjalaweta24.pl).
 * Run after production deployment to notify Bing, DuckDuckGo, Yandex & ChatGPT Search:
 *   node scripts/ping-indexnow.mjs
 */
const HOST = "www.wulkanizacjalaweta24.pl";
const BASE = `https://${HOST}`;
const KEY = "f4a9c7e2b1d8406e9a5c3f1e7b2d8a40";

async function run() {
  const smRes = await fetch(`${BASE}/sitemap.xml`);
  if (!smRes.ok) {
    throw new Error(`Failed to fetch sitemap.xml: ${smRes.status}`);
  }
  const xml = await smRes.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  if (urls.length === 0) throw new Error("No URLs found in sitemap.xml");

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `${BASE}/${KEY}.txt`,
    urlList: urls,
  };

  console.log(`Submitting ${urls.length} URLs to IndexNow (${HOST})...`);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  const text = await res.text();
  if (text) console.log(text);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
