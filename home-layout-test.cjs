const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    ignoreDefaultArgs: ["--hide-scrollbars"],
  });
  try {
    const p = await browser.newPage({ reducedMotion: "reduce" });
    await p.goto(process.argv[2] || "http://127.0.0.1:8134/");
    await p.evaluate(() => document.fonts.ready);
    for (const width of [
      1905, 1920, 2560, 1440, 1281, 1100, 1024, 768, 375, 320,
    ]) {
      await p.setViewportSize({ width, height: 960 });
      const data = await p.evaluate(() => {
        const rect = (s) => document.querySelector(s).getBoundingClientRect();
        const w = document.documentElement.clientWidth;
        const boxes = [
          "header",
          ".home-hero .container-large",
          ".ranges",
          ".home-products .grid",
          ".home-slider .container-large",
          ".home-ideas > div",
          "footer",
        ].map((s) => {
          const b = rect(s);
          return [Math.round(b.left), Math.round(w - b.right)];
        });
        return {
          boxes,
          w,
          hero: rect(".hero").width,
          background: getComputedStyle(document.querySelector(".hero"))
            .backgroundImage,
          card: Math.round(w - rect(".hero .container-large > div").right),
          overflow: document.documentElement.scrollWidth - w,
        };
      });
      console.log(width, data.boxes.map((x) => x.join("/")).join(" "));
      assert(
        data.boxes.flat().every((x) => Math.abs(x - data.boxes[0][0]) <= 1),
      );
      assert.equal(data.card, data.boxes[0][0]);
      assert.equal(data.overflow, 0);
      assert.equal(data.hero, data.w);
      assert.match(data.background, /webp/);
      if (width === 1905) {
        require("fs").mkdirSync("qa", { recursive: true });
        await require("sharp")(await p.screenshot())
          .resize(960)
          .png()
          .toFile("qa/home-wide.png");
      }
    }
  } finally {
    await browser.close();
  }
})();
