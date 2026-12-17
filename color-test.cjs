const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(5000);
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    async function check(el) {
      const read = () =>
        el.evaluate((e) => [
          getComputedStyle(e).color,
          getComputedStyle(e.querySelector("img") || e).filter,
          e.hasAttribute("data-ink"),
        ]);
      await p.mouse.move(0, 0);
      await p.waitForTimeout(310);
      const initial = await read();
      if (await el.evaluate((e) => !!e.closest("article")))
        await el
          .locator("xpath=ancestor::article")
          .hover({ position: { x: 10, y: 10 } });
      await el.hover();
      await p.waitForTimeout(85);
      const mid = await read();
      await p.waitForTimeout(270);
      const final = await read();
      assert(!final[2]);
      assert.notEqual(initial[0], mid[0]);
      assert.notEqual(mid[0], final[0]);
      if (await el.locator("img").count())
        assert.notEqual(initial[1], final[1]);
      await p.mouse.move(0, 0);
      await p.waitForTimeout(330);
      assert.deepEqual(await read(), initial);
    }
    for (const el of await p.locator("header aside > *").all()) await check(el);
    await p.click("[data-cart]");
    await check(p.locator("dialog [data-close]"));
    await p.keyboard.press("Escape");
    console.log("header and drawer OK");
    for (const route of ["home", "shop", "product"]) {
      await p.evaluate((r) => (location.hash = r), route);
      const card = p.locator(`body[data-view=${route}] main article`).first();
      await card.scrollIntoViewIfNeeded();
      for (const selector of [
        "[data-home-share],[data-copy]",
        'a[href^="#compare"]',
        "[data-like]",
      ]) {
        await check(card.locator(selector));
      }
      console.log(route, "OK");
    }
  } finally {
    await b.close();
  }
})();
