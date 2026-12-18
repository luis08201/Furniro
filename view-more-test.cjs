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
      await link.hover();
      await p.waitForTimeout(350);
      assert.equal(await link.getAttribute("data-ink"), null);
      assert.equal(await link.locator(".link-window").count(), 1);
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
