const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    await p.goto((process.argv[2] || "http://127.0.0.1:8134/") + "#shop");
    await p.click("[data-filter]");
    await p.selectOption(".ct-filters select", { label: "Bedroom" });
    for (const width of [1440, 768, 375, 320]) {
      await p.setViewportSize({ width, height: 900 });
      const gaps = await p.locator(".ct-filters").evaluate((f) => {
        const boxes = Array.from(f.children, (e) => e.getBoundingClientRect());
        return boxes
          .slice(1)
          .map((r, i) =>
            Math.max(r.left - boxes[i].right, r.top - boxes[i].bottom),
          );
      });
      console.log(width, gaps);
      assert(gaps.every((g) => g >= 16));
      assert(
        await p.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
      );
    }
    await p.click("[data-clear]");
    assert.equal(await p.inputValue(".ct-filters select"), "");
  } finally {
    await b.close();
  }
})();
