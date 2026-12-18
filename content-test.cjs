const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(4500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    for (const width of [1440, 768, 375]) {
      await p.setViewportSize({ width, height: 900 });
      for (const r of [
        "home",
        "payments",
        "returns",
        "privacy",
        "about",
        "blog",
        "contact",
        "product",
        "product/5",
        "checkout",
      ]) {
        if (["payments", "returns", "privacy"].includes(r))
          await p.locator(`footer a[href="#${r}"]`).click();
        else await p.evaluate((r) => (location.hash = r), r);
        await p.waitForSelector(
          `body[data-view="${r.split("/")[0]}"] main > *`,
        );
        await p.waitForTimeout(100);
        assert(!/lorem ipsum|kilburn/i.test(await p.innerText("main")));
        assert(
          await p.evaluate(
            () =>
              document.documentElement.scrollWidth <=
              document.documentElement.clientWidth,
          ),
          r,
        );
        if (["payments", "returns", "privacy", "about"].includes(r))
          assert.equal(await p.locator(".reading-block").count(), 3);
        if (r === "blog") {
          await p.locator("[data-read]").first().click();
          assert(
            await p
              .locator(".ed-post")
              .first()
              .innerText()
              .then((t) => t.includes("oak finish")),
          );
        }
        if (r.startsWith("product")) {
          await p.locator(".ct-tabs button").nth(1).click();
          assert.match(await p.innerText(".ct-copy"), /Collection/);
          await p.locator(".ct-tabs button").first().click();
          assert.match(
            await p.innerText(".ct-copy"),
            r === "product" ? /Asgaard/ : /Muggo/,
          );
        }
      }
      console.log(width, "OK");
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
