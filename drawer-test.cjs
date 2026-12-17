const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(5000);
    await p.goto((process.argv[2] || "http://127.0.0.1:8134/") + "#favorites");
    const state = () =>
      p
        .locator("dialog")
        .evaluate((d) => [
          d.open,
          getComputedStyle(d).display,
          +getComputedStyle(d).opacity,
          +getComputedStyle(d, "::backdrop").opacity,
        ]);
    for (const [width, mode] of [
      [1440, "icon"],
      [768, "escape"],
      [375, "link"],
    ]) {
      await p.setViewportSize({ width, height: 840 });
      await p.click("[data-cart]");
      await p.waitForTimeout(90);
      const start = await state();
      assert(
        start[0] && start.slice(2).every((x) => x > 0 && x < 1),
        JSON.stringify(start),
      );
      await p.waitForTimeout(400);
      assert.equal((await state())[2], 1);
      if (mode === "escape") await p.keyboard.press("Escape");
      else
        await p.click(
          mode === "icon" ? "dialog [data-close]" : 'dialog a[href="#cart"]',
        );
      await p.waitForTimeout(75);
      const end = await state();
      assert(
        !end[0] && end.slice(2).every((x) => x > 0 && x < 1),
        JSON.stringify(end),
      );
      await p.waitForTimeout(320);
      assert.equal((await state())[1], "none");
      console.log(width, mode, "OK");
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.click("[data-cart]");
    assert.equal((await state())[2], 1);
    await p.keyboard.press("Escape");
    assert.equal((await state())[1], "none");
    console.log("reduced motion OK");
  } finally {
    await b.close();
  }
})();
