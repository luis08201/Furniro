const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage();
    p.setDefaultTimeout(5000);
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    await p.waitForTimeout(600);
    const dots = p.locator(".home-slider [data-room]");
    assert.equal(await dots.count(), 4);
    for (const width of [1905, 1600, 1440, 1281, 1024, 768, 375, 320]) {
      await p.setViewportSize({ width, height: 880 });
      const titles = new Set();
      for (let i = 0; i < 4; i++) {
        await dots.nth(i).click();
        await p.evaluate(() =>
          Promise.all(
            [...document.querySelectorAll(".home-slider img")].map((img) =>
              img.decode(),
            ),
          ),
        );
        assert.equal(await dots.nth(i).getAttribute("aria-current"), "true");
        const result = await p.evaluate(() => {
          const rect = (s) => document.querySelector(s).getBoundingClientRect(),
            a = rect(".room-focus a"),
            t = rect(".room-focus strong");
          return [
            t.bottom < a.bottom &&
              t.right <= a.right &&
              a.right + 48 <= rect(".room-focus").right,
            [...document.querySelectorAll(".home-slider img")].every((img) => {
              const b = img.getBoundingClientRect();
              return (
                b.left >= 0 &&
                b.right <= document.documentElement.clientWidth + 1 &&
                img.naturalWidth > 300
              );
            }),
            document.querySelector(".room-focus strong").textContent,
          ];
        });
        assert(result[0] && result[1], JSON.stringify([width, i, result]));
        titles.add(result[2]);
        if (width === 1905 && i === 2) {
          require("fs").mkdirSync("qa", { recursive: true });
          const png = await p.locator(".home-slider").screenshot();
          await require("sharp")(png).resize(950).png().toFile("qa/slider.png");
        }
      }
      assert.equal(titles.size, 4);
      await p.click(".home-slider [data-next]");
      assert.equal(await dots.first().getAttribute("aria-current"), "true");
      console.log(width, "OK");
    }
  } finally {
    await browser.close();
  }
})();
