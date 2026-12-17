const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(5000);
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    for (const [route, selector] of [
      ["contact", "input[name=name]"],
      ["contact", "textarea"],
      ["favorites", "select"],
      ["shop", ".ct-bar select"],
      ["blog", ".ed-side input"],
      ["product", ".ct-actions input"],
      ["checkout", ".pur-fields select"],
      ["checkout", "input[type=radio]"],
      ["home", "footer input"],
    ]) {
      await p.evaluate((r) => (location.hash = r), route);
      await p.waitForSelector(`body[data-view=${route}]`);
      const el = p.locator(selector).first();
      await el.scrollIntoViewIfNeeded();
      await p.mouse.move(1, 1);
      await p.waitForTimeout(550);
      const style = () =>
        el.evaluate((e) => {
          const s = getComputedStyle(e.closest(".ct-actions > div") || e);
          return [
            s.boxShadow,
            s.transitionDuration,
            s.backgroundImage,
            e.offsetWidth,
            e.offsetHeight,
          ];
        });
      const idle = await style();
      assert(idle[1].includes("0.25s"), selector);
      await el.hover();
      await p.waitForTimeout(310);
      const hover = await style();
      assert.notEqual(hover[0], idle[0]);
      await el.focus();
      await p.mouse.move(1, 1);
      await p.waitForTimeout(310);
      const focus = await style();
      assert.notEqual(focus[0], hover[0]);
      assert.deepEqual(focus.slice(2), idle.slice(2));
      await el.blur();
      await p.waitForTimeout(320);
      assert.deepEqual(await style(), idle);
      console.log(route, selector, "OK");
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await p
        .locator("footer input")
        .evaluate((e) => getComputedStyle(e).transitionDuration),
      "0s",
    );
    console.log("reduced motion OK");
  } finally {
    await b.close();
  }
})();
