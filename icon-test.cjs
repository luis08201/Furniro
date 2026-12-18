const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(6000);
    await p.addInitScript(() => (localStorage.cart = JSON.stringify({ 0: 1 })));
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    for (const [route, selectors] of Object.entries({
      shop: [
        "[data-filter]",
        "[data-layout=grid]",
        "[data-layout=list]",
      ],
      home: ["header aside a", "[data-cart]", "[data-next]"],
      about: ["[data-next]"],
      product: ["dd a", "[data-step]"],
      compare: [],
      blog: [".ed-meta img"],
      contact: [".ed-details img"],
      cart: ["[data-purchase-remove]", "[data-plus]"],
      checkout: [],
    })) {
      await p.evaluate((r) => (location.hash = r), route);
      await p.waitForSelector(`body[data-view=${route}]`);
      if (['shop','compare','blog','contact','cart','checkout'].includes(route)) {
        const icons = p.locator(':is(.ct-benefits,.ed-benefits,.pur-benefits) img');
        assert.equal(await icons.count(),4,route);
        for (const icon of await icons.all()) {
          await icon.hover();
          await p.waitForTimeout(300);
          assert.deepEqual(await icon.evaluate(e=>{
            const s=getComputedStyle(e);
            return [s.scale,s.translate,s.filter];
          }),['none','none','none'],route);
        }
      }
      for (const selector of selectors) {
        const target = p.locator(selector).first();
        await target.hover();
        await p.waitForTimeout(300);
        assert.equal(await target.getAttribute("data-ink"), null, selector);
        const state = await target.evaluate(
          (e) => getComputedStyle(e.querySelector("img,svg,[data-next] span") || e, e.matches('.home-slider [data-next]') ? '::before' : null).scale,
        );
        assert(+state > 1, selector + ": " + state);
        await p.mouse.move(1, 1);
      }
      console.log(route, "OK");
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.hover("[data-cart]");
    assert.equal(
      await p
        .locator("[data-cart] img")
        .evaluate((e) => getComputedStyle(e).scale),
      "none",
    );
  } finally {
    await b.close();
  }
})();
