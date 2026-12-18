const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(6000);
    for (const width of [1440, 768, 375]) {
      await p.setViewportSize({ width, height: 900 });
      await p.goto((process.argv[2] || "http://127.0.0.1:8134/") + "#compare");
      const link = p.locator(".ct-head > div:first-child a");
      await link.scrollIntoViewIfNeeded();
      await p.waitForTimeout(650);
      const sample = () => link.evaluate(a => {
        const range = document.createRange();
        range.selectNodeContents(a.querySelector('.link-window > span')?.firstChild || a);
        const rect = range.getBoundingClientRect();
        return [rect.x, rect.y, getComputedStyle(a).backgroundColor, a.hasAttribute('data-ink')];
      });
      const initial = await sample();
      await link.hover();
      for (const delay of [80, 100, 200]) {
        await p.waitForTimeout(delay);
        assert.deepEqual(await sample(), initial);
      }
      await p.mouse.move(1,1);
      await p.waitForTimeout(100);
      assert.deepEqual(await sample(), initial);
      assert.equal(await link.getAttribute("data-ink"), null);
      assert.equal(await link.locator(".link-window").count(), 0);
      assert.deepEqual(
        await link.evaluate((a) => [
          getComputedStyle(a).backgroundColor,
          getComputedStyle(a).borderBottomWidth,
        ]),
        ["rgba(0, 0, 0, 0)", "2px"],
      );
      await link.click();
      await p.waitForSelector("body[data-view=shop] .ct-bar");
      console.log(width, "OK");
    }
  } finally {
    await b.close();
  }
})();
