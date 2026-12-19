// Renders each .card in cards.html to a 1080x1350 JPEG.
// Usage: node tools/explainers/render.js [outdir]
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2] || path.join(__dirname, 'out');
  require('fs').mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1400 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'cards.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  for (const card of await page.$$('.card')) {
    const id = await card.getAttribute('id');
    await card.screenshot({ path: path.join(out, `explainer-${id}.jpg`), type: 'jpeg', quality: 90 });
    console.log(id);
  }
  await browser.close();
})();
