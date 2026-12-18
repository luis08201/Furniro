const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(5000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto((process.argv[2] || "http://127.0.0.1:8134/") + "#shop");
    await p.selectOption("[aria-label=Show]", "10");
    await p.waitForSelector(".ct-grid article:nth-child(10)");
    const rows = await p
      .locator(".ct-grid article")
      .evaluateAll((es) =>
        es.map((e) => [
          e.querySelector("h3").innerText,
          e.querySelector("img").src,
          e.querySelector("b").innerText,
        ]),
      );
    assert.equal(new Set(rows.map((x) => x[0])).size, 10);
    for (const [i, [name, src, price]] of rows.entries()) {
      await p.evaluate((i) => (location.hash = "product/" + i), i);
      await p.waitForFunction(
        (n) => document.querySelector("main h1")?.textContent === n,
        name,
      );
      assert.equal(await p.innerText(".ct-price"), price);
      for (const t of await p.locator("[data-thumb]").all()) {
        await t.click();
        const url = await p.locator(".ct-main img").evaluate(async (e) => {
          await e.decode();
          return e.src;
        });
        assert(url === src || (i === 8 && url.endsWith("gallery-6.webp")));
      }
      await p.locator(".ct-tabs button").nth(1).click();
      assert.match(await p.innerText(".ct-copy"), /Width:/);
      await p.locator(".ct-tabs button").last().click();
      assert.equal(await p.locator("[data-review]").count(), 5);
      await p.click(".ct-actions [data-add]");
      assert((await p.innerText("dialog")).includes(name));
      await p.keyboard.press("Escape");
      console.log(name, "OK");
    }
    await p.evaluate(() => (location.hash = "compare"));
    await p.selectOption(".ct-head select", "5");
    assert.match(await p.innerText(".ct-table"), /FN-006/);
    assert.match(await p.innerText(".ct-table"), /Charcoal fabric/);
    assert.deepEqual(errors, []);
    console.log("comparison OK");
  } finally {
    await b.close();
  }
})();
