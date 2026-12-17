const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage();
    const url = process.argv[2] || "http://127.0.0.1:8134/";
    await p.addInitScript(() => {
      const sample = () =>
        (window.times = ["h1", "main p", "header"].map(
          (s) =>
            window.gsap
              ?.getTweensOf(document.querySelector(s))[0]
              ?.duration() || 0,
        ));
      document.addEventListener("DOMContentLoaded", sample);
      window.addEventListener("hashchange", () =>
        queueMicrotask(() => setTimeout(sample, 0)),
      );
    });
    await p.goto(url);
    for (const route of ["home", "contact"]) {
      if (route === "contact") {
        await p.evaluate(() => {
          window.times = [];
          location.hash = "contact";
        });
        await p.waitForFunction(() => times.length === 3);
      }
      const times = await p.evaluate(() => times);
      console.log(route, times);
      assert.deepEqual(times, [0.2, 0.3, 0.5]);
      await p.waitForTimeout(650);
      assert.equal(
        await p.locator("header").evaluate((e) => getComputedStyle(e).opacity),
        "1",
      );
    }
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.reload();
    assert.deepEqual(await p.evaluate(() => times), [0, 0, 0]);
    console.log("reduced motion OK");
  } finally {
    await browser.close();
  }
})();
