import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

// Serve the production files in memory so the test needs no running dev server.
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const javaScriptEnabled of [false, true]) {
    const page = await browser.newPage({ javaScriptEnabled });
    // The intro covers the page on a first visit, so check as a returning visitor.
    await page.addInitScript(() => localStorage.setItem('introSeen', '1'));
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== 'http://localhost') return route.abort();
      const path = url.pathname === '/' ? '/index.html' : url.pathname;
      return route.fulfill({ path: `dist${path}` });
    });

    for (const [width, height] of [[360, 540], [320, 568], [375, 667], [568, 320], [740, 360]]) {
      await page.setViewportSize({ width, height });
      await page.goto('http://localhost/');
      await page.evaluate(() => document.fonts.ready);

      const label = `${width}x${height}, JavaScript ${javaScriptEnabled ? 'on' : 'off'}`;
      const heading = await page.locator('h1').boundingBox();
      const header = await page.locator('header').boundingBox();
      assert.ok(heading && header && heading.y >= header.y + header.height, label);
      assert.ok(heading.y + heading.height <= height, `${label}: headline requires scrolling`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${label}: horizontal overflow`);

      const button = await page.locator('#top a[href="#contact"]').boundingBox();
      assert.ok(button, `${label}: missing hero button`);
      const bottom = button.y + button.height;
      console.log(`${label}: hero button ends at ${bottom.toFixed(1)}px`);
      assert.ok(bottom <= height, `${label}: hero button requires scrolling`);

      const toggle = page.locator('[data-menu-button]');
      assert.equal(await toggle.isVisible(), javaScriptEnabled, label);
      if (javaScriptEnabled) await toggle.press('Enter');

      const links = page.locator('header nav a');
      assert.equal(await links.count(), 4, label);
      for (const link of await links.all()) {
        const box = await link.boundingBox();
        assert.ok(box && box.height >= 44 && box.x >= 0 && box.x + box.width <= width,
          `${label}: check link size and visibility`);
        if (!javaScriptEnabled) assert.ok(box.y + box.height <= heading.y, label);
      }

      await page.locator('header a[href="/#build"]').press('Enter');
      await page.waitForURL('http://localhost/#build');
      assert.equal(await page.locator('nav').isVisible(), !javaScriptEnabled, label);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
