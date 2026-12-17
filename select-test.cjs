const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    p.setDefaultTimeout(5000);
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    let count = 0;
    for (const width of [1440, 768, 375, 320]) {
      await p.setViewportSize({ width, height: 850 });
      for (const [route, n] of Object.entries({
        favorites: 2,
        search: 2,
        shop: 3,
        compare: 1,
        checkout: 2,
        blog: 0,
      })) {
        await p.evaluate((r) => (location.hash = r), route);
        await p.waitForSelector(`body[data-view=${route}] main > :first-child`);
        if (route === "shop") await p.click("[data-filter]");
        const controls = p.locator("main select:visible");
        assert.equal(await controls.count(), n, route);
        for (const el of await controls.all()) {
          const state = await el.evaluate((e) => {
            const s = getComputedStyle(e);
            return [
              s.appearance,
              s.backgroundImage.includes("svg"),
              s.backgroundPositionY,
              parseFloat(s.paddingRight),
              e.clientWidth,
            ];
          });
          assert(
            state[0] === "none" &&
              state[1] &&
              state[2] === "50%" &&
              state[3] >= 32 &&
              state[4] > state[3],
            `${width} ${route} ${state}`,
          );
          count++;
        }
        if (route === "favorites" && width === 1440) {
          await p.waitForTimeout(600);
          require("fs").mkdirSync("qa", { recursive: true });
          await p.locator(".tools").screenshot({ path: "qa/selects.png" });
        }
      }
      console.log(width, "OK");
    }
    console.log(count, "select checks");
  } finally {
    await b.close();
  }
})();
