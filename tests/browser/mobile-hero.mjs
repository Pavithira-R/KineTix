import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

// Serve the production files in memory so the test needs no running dev server.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const javaScriptEnabled of [false, true]) {
    const page = await browser.newPage({ javaScriptEnabled });
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://localhost') return route.abort();
      const path = url.pathname === '/' ? '/index.html' : url.pathname;
      return route.fulfill({ path: `dist${path}` });
    });

    for (const [width, height] of [[360, 540], [320, 568], [375, 667]]) {
      await page.setViewportSize({ width, height });
      await page.goto('http://localhost/');
      await page.evaluate(() => document.fonts.ready);

      const label = `${width}x${height}, JavaScript ${javaScriptEnabled ? 'on' : 'off'}`;
      const button = await page.locator('#top a[href="#contact"]').boundingBox();
      assert.ok(button, `${label}: missing hero button`);
      const bottom = button.y + button.height;
      console.log(`${label}: hero button ends at ${bottom.toFixed(1)}px`);
      assert.ok(bottom <= height, `${label}: hero button requires scrolling`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
