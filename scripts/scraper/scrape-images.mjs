import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const ASINS = [
  'B07W7KFFFF', 'B01HRYFODO', 'B0F94B7PTB', 'B0FJFMNP4M',
  'B00ZWOUH4S', 'B0DPXFT28V', 'B06XW2HZ89', 'B0CPD3PLRJ',
  'B083JW5YKM', 'B07KFY7TKC', 'B07FY342LV', 'B09MKT7PRZ',
  'B0B3RH59X8', 'B0FVYGPJ17', 'B09KZRRJ9Y', 'B0CV47G5F5',
  'B0FX8ZD4FG', 'B0DT6Q4NJT', 'B0DGKFC7B8', 'B096RRKV2Y',
  'B09BDZZQ4Y'
];

const OUTPUT_DIR = '/app/output';
const DELAY_MS = 1500;
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

async function scrapeOne(context, asin) {
  const page = await context.newPage();
  try {
    await page.goto(`https://www.amazon.es/dp/${asin}`, {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });

    try { await page.locator('#sp-cc-accept').click({ timeout: 2000 }); } catch {}

    const img = page.locator('#landingImage, #imgBlkFront').first();
    await img.waitFor({ state: 'attached', timeout: 15000 });

    const url = (await img.getAttribute('data-old-hires'))
      || (await img.getAttribute('data-a-dynamic-image'))
      || (await img.getAttribute('src'));

    if (!url || url.startsWith('data:')) {
      return { asin, ok: false, reason: 'no image url found' };
    }

    let imageUrl = url;
    if (url.startsWith('{')) {
      try {
        const map = JSON.parse(url);
        const entries = Object.entries(map);
        entries.sort((a, b) => (b[1][0] * b[1][1]) - (a[1][0] * a[1][1]));
        imageUrl = entries[0][0];
      } catch {
        imageUrl = url;
      }
    }

    const response = await context.request.get(imageUrl, {
      headers: { 'User-Agent': USER_AGENT, 'Referer': `https://www.amazon.es/dp/${asin}` }
    });
    if (!response.ok()) {
      return { asin, ok: false, reason: `HTTP ${response.status()}` };
    }
    const buffer = await response.body();

    if (buffer.length < 1000) {
      return { asin, ok: false, reason: `image too small (${buffer.length} bytes)` };
    }

    const ext = (imageUrl.match(/\.(jpg|jpeg|png|webp)/i)?.[1] || 'jpg').toLowerCase();
    const filename = `${asin}.${ext === 'jpeg' ? 'jpg' : ext}`;
    await fs.writeFile(path.join(OUTPUT_DIR, filename), buffer);
    return { asin, ok: true, bytes: buffer.length, filename };
  } catch (err) {
    return { asin, ok: false, reason: err.message.split('\n')[0] };
  } finally {
    await page.close();
  }
}

(async () => {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: USER_AGENT,
    locale: 'es-ES',
    viewport: { width: 1366, height: 900 },
    extraHTTPHeaders: { 'Accept-Language': 'es-ES,es;q=0.9,en;q=0.5' }
  });

  console.log(`Scraping ${ASINS.length} products...\n`);
  const results = [];
  for (const asin of ASINS) {
    const result = await scrapeOne(context, asin);
    results.push(result);
    const tag = result.ok ? `OK   ${result.filename} (${(result.bytes / 1024).toFixed(1)} KB)` : `FAIL ${result.reason}`;
    console.log(`[${asin}] ${tag}`);
    await new Promise(r => setTimeout(r, DELAY_MS));
  }

  await browser.close();

  const ok = results.filter(r => r.ok).length;
  console.log(`\n=== Done: ${ok}/${results.length} images saved to public/products/ ===`);
  const fails = results.filter(r => !r.ok);
  if (fails.length) {
    console.log('\nFailed ASINs:');
    fails.forEach(f => console.log(`  ${f.asin}: ${f.reason}`));
  }
  process.exit(fails.length === results.length ? 1 : 0);
})();
