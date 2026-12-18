const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(6000);
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    for (const width of [1905, 768, 375])
      for (const route of ["home", "about"]) {
        await p.setViewportSize({ width, height: 900 });
        await p.evaluate((r) => (location.hash = r), route);
        const next = p.locator(`body[data-view=${route}] .slider [data-next]`);
        await next.scrollIntoViewIfNeeded();
        await p.waitForTimeout(650);
        const photo = p.locator(".slider img").first(),
          src = await photo.getAttribute("src");
        const box = await next.boundingBox();
        await next.click();
        await p.waitForTimeout(140);
        const opacity = await photo.evaluate(
          (e) => +getComputedStyle(e).opacity,
        );
        assert(opacity > 0 && opacity < 1, `${route} opacity ${opacity}`);
        assert.notEqual(await photo.getAttribute("src"), src);
        await p.waitForTimeout(530);
        assert.deepEqual(await next.boundingBox(), box);
        await p.evaluate(
          (n) => {
            while (n--) document.querySelector(".slider [data-next]").click();
          },
          route === "home" ? 3 : 2,
        );
        await p.waitForTimeout(650);
        assert.equal(await photo.getAttribute("src"), src);
        assert.equal(await p.locator("[data-room-exit]").count(), 0);
        assert.equal(
          await photo.evaluate((e) => getComputedStyle(e).opacity),
          "1",
        );
        console.log(route, width, "OK");
      }
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.click(".slider [data-next]");
    assert.equal(await p.locator("[data-room-exit]").count(), 0);
    console.log("reduced motion OK");
  } finally {
    await b.close();
  }
})();
