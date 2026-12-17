const { chromium } = require("playwright");
(async () => {
  let b = await chromium.launch();
  try {
    let p = await b.newPage();
    p.on("pageerror", (e) => {
      console.error(e.message, e.stack.slice(0, 220));
      process.exitCode = 1;
    });
    p.setDefaultTimeout(2500);
    const expected = [32, 4, 0, 32, 1, 0, 12];
    const show = async () => {
      await p.waitForTimeout(550);
      require("node:assert/strict").equal(
        await p.locator(".w-dyn-items > div").count(),
        expected.shift(),
      );
      console.log(
        await p.evaluate(() => [
          document.querySelector(".w-dyn-items")?.children.length,
          document
            .querySelector(".ct-bar span,.ed-feed")
            ?.innerText.slice(0, 50),
        ]),
      );
    };
    await p.goto("http://127.0.0.1:8134/#shop");
    await show();
    await p.click("[data-filter]");
    await p.fill(".ct-filters input", "Leviosa");
    await show();
    await p.selectOption(".ct-filters select", "Bedroom");
    await show();
    await p.click("[data-clear]");
    await show();
    await p.goto("http://127.0.0.1:8134/#blog");
    await p.click("[data-topic=Interior]");
    await show();
    await p.fill(".ed-side input", "xxxx");
    await show();
    await p.goto("http://127.0.0.1:8134/#shop/1");
    await show();
  } finally {
    await b.close();
  }
})();
