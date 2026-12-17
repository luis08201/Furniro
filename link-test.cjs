const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(6000);
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    await p.waitForTimeout(600);
    for (const selector of [
      "header nav a",
      "footer a",
      "main a:has(.link-window)",
    ]) {
      if (selector.startsWith("main"))
        await p.evaluate(() => (location.hash = "shop"));
      const a = p.locator(selector).first();
      const track = a.locator(".link-window > span");
      await track.waitFor();
      const y = () => track.evaluate((t) => gsap.getProperty(t, "yPercent"));
      await a.hover();
      await p.waitForTimeout(95);
      const mid = await y();
      assert(mid < 0 && mid > -100);
      await p.waitForTimeout(300);
      assert.equal(await y(), -100);
      await p.mouse.move(1, 1);
      await p.waitForTimeout(360);
      assert.equal(await y(), 0);
      console.log(selector, "OK");
    }
    assert.equal(
      await p
        .locator("header aside .link-window, footer form .link-window")
        .count(),
      0,
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.locator("nav a").first().hover();
    await p.waitForTimeout(130);
    assert.equal(
      await p
        .locator("nav .link-window > span")
        .first()
        .evaluate((t) => gsap.getProperty(t, "yPercent")),
      0,
    );
  } finally {
    await b.close();
  }
})();
