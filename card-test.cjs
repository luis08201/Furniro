const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 850 } });
    const base = process.argv[2] || "http://127.0.0.1:8134/";
    for (const route of ["home", "shop", "product"]) {
      await p.mouse.move(1, 1);
      await p.goto(base + "#" + route);
      await p.waitForSelector(`body[data-view=${route}] article:nth-child(2)`);
      const cards = p.locator("main article > div");
      const second = cards.nth(1);
      await second.scrollIntoViewIfNeeded();
      await p.waitForTimeout(700);
      const opacity = () =>
        second.evaluate((el) => +getComputedStyle(el).opacity);
      const idle = async () =>
        cards.evaluateAll(
          (nodes) =>
            nodes.filter((n) => +getComputedStyle(n).opacity > 0).length,
        );
      console.log(route, "visible at rest", await idle());
      assert.equal(await idle(), 0);
      await second.locator("..").hover({ position: { x: 30, y: 50 } });
      await p.waitForTimeout(90);
      const mid = await opacity();
      assert(mid > 0 && mid < 1);
      await p.waitForTimeout(380);
      assert.equal(await opacity(), 1);
      await p.mouse.move(1, 1);
      await p.waitForTimeout(90);
      const out = await opacity();
      assert(out > 0 && out < 1);
      await p.waitForTimeout(380);
      assert.equal(await idle(), 0);
      console.log(route, "smooth in/out OK");
    }
  } finally {
    await browser.close();
  }
})();
