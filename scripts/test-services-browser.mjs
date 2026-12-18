// Keep Playwright outside the repository; see docs/services-redesign.md.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

if (!process.env.PLAYWRIGHT_MODULE) throw new Error('Set PLAYWRIGHT_MODULE to an external Playwright index.mjs');
const { chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const base = process.env.SERVICES_TEST_URL ?? 'http://127.0.0.1:4321';
let scenarios = 0;
try {
  for (const path of ['/en/', '/']) {
    for (const mode of [
      { name: 'desktop', width: 1440 },
      { name: 'narrow hover', width: 900 },
      { name: 'phone', width: 390, touch: true },
      { name: 'wide touch', width: 1100, touch: true },
      { name: 'phone reduced motion', width: 390, touch: true, reduce: true },
      { name: 'desktop no JS', width: 1440, noJS: true },
      { name: 'phone no JS', width: 390, touch: true, noJS: true },
      { name: 'desktop 125% text', width: 1440, fontSize: 20 },
      { name: 'desktop 200% text', width: 1440, fontSize: 32 },
      { name: 'desktop 125% text no JS', width: 1440, fontSize: 20, noJS: true },
      { name: 'desktop 200% text no JS', width: 1440, fontSize: 32, noJS: true },
    ]) {
      const context = await browser.newContext({
        viewport: { width: mode.width, height: 1000 },
        hasTouch: !!mode.touch,
        isMobile: !!mode.touch,
        javaScriptEnabled: !mode.noJS,
        reducedMotion: mode.reduce ? 'reduce' : 'no-preference',
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(base + path);
      await page.evaluate(() => document.fonts.ready);
      if (mode.fontSize) {
        // Direct style assignment also works when page script execution is disabled;
        // Playwright's addStyleTag waits for a load callback that cannot run there.
        await page.evaluate((size) => { document.documentElement.style.fontSize = `${size}px`; }, mode.fontSize);
        if (!mode.noJS) await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      }
      const cards = page.locator('#services .pk');
      assert.equal(await cards.count(), 3);
      const first = cards.nth(0);
      const second = cards.nth(1);
      const buttons = cards.locator('button[aria-controls]');
      assert.equal(await buttons.count(), 3, 'each package needs a real disclosure button');
      const details = first.locator('.pk-more');
      const visible = () => details.evaluate((el) => getComputedStyle(el).visibility === 'visible');
      const expanded = (index) => buttons.nth(index).getAttribute('aria-expanded');
      await first.scrollIntoViewIfNeeded();
      const firstBox = await first.boundingBox();
      const secondBox = await second.boundingBox();
      const hintBox = await page.locator('#services .svc-extra').boundingBox();
      if (hintBox) {
        for (const inner of await cards.locator('.pk-in').all()) {
          const box = await inner.boundingBox();
          assert.ok(box.y + box.height <= hintBox.y, 'closed cards must reserve enough space above the included tiles at enlarged text sizes');
        }
      }
      if (mode.touch || mode.width <= 900) {
        assert.ok(secondBox.y >= firstBox.y + firstBox.height, 'stack cards without overlap');
      } else assert.ok(Math.abs(firstBox.y - secondBox.y) < 1, 'three desktop columns');

      if (mode.noJS) {
        if (mode.touch) assert.equal(await visible(), true, 'no-JS touch details visible');
        else {
          await first.locator('.pick').focus();
          await page.waitForTimeout(500);
          assert.equal(await visible(), true, 'no-JS keyboard reveals details');
        }
      } else {
        assert.equal(await expanded(0), 'false');
        assert.equal(await visible(), false);
        for (const target of [buttons.nth(0), first.locator('.pick')]) {
          const box = await target.boundingBox();
          assert.ok(box.height >= 44 && box.width >= 44, '44px tap target');
        }
        if (mode.touch) {
          const before = await first.locator('.pick').boundingBox();
          await buttons.nth(0).tap();
          assert.equal(await expanded(0), 'true');
          const after = await first.locator('.pick').boundingBox();
          assert.ok(Math.abs(before.y - after.y) < 2, 'Choose stays still on expansion');
          await buttons.nth(0).tap();
          assert.equal(await expanded(0), 'false', 'second tap collapses despite focus');
          await first.locator('.for').tap();
          assert.equal(await expanded(0), 'true', 'card body tap opens');
          await buttons.nth(1).tap();
          assert.equal(await expanded(0), 'false');
          assert.equal(await expanded(1), 'true', 'only one touch card open');
          await page.keyboard.press('Escape');
          assert.equal(await expanded(1), 'false');
          assert.equal(await buttons.nth(1).evaluate((el) => el === document.activeElement), true);
          await buttons.nth(0).tap();
          await second.locator('.pick').tap();
          assert.equal(await page.locator('[data-package-select]').inputValue(), 'Standard', 'first tap also selects below an already expanded card');
          assert.equal(await expanded(0), 'true', 'moving focus to Choose must not collapse a preceding card under the finger');
        } else {
          await first.hover();
          await page.waitForTimeout(500);
          assert.equal(await visible(), true);
          assert.equal(await expanded(0), 'true');
          const focusBeforeEscape = await page.evaluate(() => document.activeElement?.tagName);
          await page.keyboard.press('Escape');
          assert.equal(await expanded(0), 'false', 'Escape dismisses a mouse-only hover overlay');
          assert.equal(await page.evaluate(() => document.activeElement?.tagName), focusBeforeEscape, 'hover dismissal must not steal focus');
          await page.mouse.move(1, 1);
          await buttons.nth(0).focus();
          assert.equal(await expanded(0), 'true', 'keyboard focus opens');
          await page.keyboard.press('Escape');
          assert.equal(await expanded(0), 'false', 'Escape dismisses even with focus');
          await page.keyboard.press('Enter');
          assert.equal(await expanded(0), 'true', 'Enter reopens');
          await page.keyboard.press('Tab');
          assert.equal(await first.locator('.pick').evaluate((el) => el === document.activeElement), true);
        }
        if (mode.reduce) assert.equal(await details.evaluate((el) => getComputedStyle(el).transitionDuration), '0s');
        // Reload before each pick: the first pointer activation must select even on a closed card.
        for (const value of ['Starter', 'Standard', 'Store', 'Not sure']) {
          await page.goto(base + path);
          const link = page.locator(`#services a[data-package="${value}"]`);
          if (mode.touch) await link.tap();
          else await link.click();
          assert.equal(await page.locator('[data-package-select]').inputValue(), value);
          assert.equal(new URL(page.url()).hash, '#contact');
        }
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, 'no horizontal overflow');
      assert.deepEqual(errors, []);
      console.log(`PASS ${path} ${mode.name}`);
      scenarios++;
      await context.close();
    }
  }
  console.log(`Services browser checks: ${scenarios} scenarios passed`);
} finally {
  await browser.close();
}
