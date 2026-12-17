const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(5000);
    p.on("pageerror", (e) => {
      console.error(e.message);
      process.exitCode = 1;
    });
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    await p.click('[data-cart]');
    const shop = p.locator('dialog .pur-empty a');
    await shop.hover();
    assert.equal(await shop.getAttribute('data-ink'), null);
    await p.waitForTimeout(310);
    assert.equal(await shop.evaluate(el => getComputedStyle(el).color), 'rgb(137, 101, 23)');
    console.log('Empty cart Shop: gold, no radial fill');
    const close = p.locator('dialog [data-close]');
    await close.hover();
    assert.equal(await close.getAttribute('data-ink'), null);
    await close.click();
    await p.waitForSelector('dialog', {state:'hidden'});
    console.log('Cart close: no radial hover, closes OK');
    const excluded = p.locator('header aside a, header aside button, footer form button');
    assert.equal(await excluded.count(), 5);
    const affected = [];
    for (const control of await excluded.all()) {
      await control.hover();
      if (await control.getAttribute('data-ink')) affected.push(await control.evaluate(el => el.querySelector('img')?.alt || el.textContent));
    }
    assert.deepEqual(affected, []);
    console.log('Header and Subscribe: no radial hover');
    for (const [route, selector] of [
      ["home", ".hero .btn"],
      ["shop", "[data-filter]"],
      ["product", ".ct-actions a"],
      ["contact", ".ed-contact button"],
      ["blog", "[data-topic]"],
      ["shop", ".ct-pages button"],
    ]) {
      await p.evaluate((r) => (location.hash = r), route);
      const el = p.locator(selector).first();
      await el.scrollIntoViewIfNeeded();
      await p.waitForTimeout(550);
      const box = await el.boundingBox();
      await p.mouse.move(box.x + 4, box.y + box.height / 2);
      await p.waitForTimeout(90);
      const mask = () =>
        el.evaluate((e) => getComputedStyle(e).backgroundImage);
      const first = await mask();
      assert.match(first, /radial-gradient/);
      await p.mouse.move(box.x + box.width - 4, box.y + box.height / 2);
      await p.waitForTimeout(450);
      assert.notEqual(await mask(), first);
      assert.deepEqual(await el.boundingBox(), box);
      await p.mouse.move(1, 1);
      await p.waitForTimeout(380);
      assert.equal(await el.getAttribute("data-ink"), null);
      console.log(route, selector, "OK");
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.locator("[data-filter]").hover();
    await p.mouse.move(0, 0);
    await p.waitForTimeout(50);
    assert.equal(
      await p.locator("[data-filter]").getAttribute("data-ink"),
      null,
    );
  } finally {
    await b.close();
  }
})();
