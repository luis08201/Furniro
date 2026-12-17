const fs = require("node:fs"),
  assert = require("node:assert/strict"),
  { chromium } = require("playwright");
const files = fs
  .readdirSync("assets")
  .filter((f) => /\.(png|jpe?g|webp|svg|avif|gif)$/i.test(f));
const sizes = files.map((f) => fs.statSync("assets/" + f).size);
console.log(files.length, "images, max bytes:", Math.max(...sizes));
assert(Math.max(...sizes) <= 380000);
(async () => {
  const b = await chromium.launch();
  try {
    const page = await b.newPage();
    const errors = [];
    page.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(8000);
    await page.goto((process.argv[2] || "http://127.0.0.1:8134/") + "#product");
    for (const width of [1440, 768, 375]) {
      await page.setViewportSize({ width, height: 900 });
      for (const id of [0, 1, 2, 3]) {
        await page.click(`[data-thumb="${id}"]`);
        const img = page.locator(".ct-main img");
        const [w, h] = await img.evaluate(async (el) => {
          await el.decode();
          return [el.naturalWidth, el.clientWidth];
        });
        assert(w >= h, `${id}: ${w} < ${h}`);
        if (id === 2 && width === 1440) {
          fs.mkdirSync("qa", { recursive: true });
          await img.screenshot({ path: "qa/armchair.png" });
          console.log("armchair", w, h);
        }
      }
      console.log(width, "gallery OK");
    }
    for (const route of [
      "blog",
      "shop",
      "compare",
      "cart",
      "contact",
      "checkout",
      "home",
    ]) {
      await page.evaluate((r) => (location.hash = r), route);
      await page.waitForSelector(
        `body[data-view=${route}] main > :first-child`,
      );
      await page.evaluate(() =>
        Promise.all([...document.images].map((i) => i.decode())),
      );
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
