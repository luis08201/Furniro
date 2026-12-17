const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch();
  try {
    for (const width of [1440, 768, 375]) {
      let p = await b.newPage({ viewport: { width, height: 900 } });
      p.setDefaultTimeout(3000);
      p.on("pageerror", (e) => console.error(e));
      await p.goto(
        require("url").pathToFileURL(__dirname + "/index.html").href,
      );
      await p.screenshot({ path: width + ".png" });
      for (let j = 0; j < 3; j++) await p.click("[data-next]");
      await p.click(".hero a");
      await p.waitForSelector('body[data-view="shop"] article');
      await p.click('article a[href="#product/0"]',{position:{x:24,y:42}});
      await p.click(".ct-actions [data-add]");
      await p.click('dialog a[href="#cart"]');
      await p.waitForSelector(".pur-cart .pur-qty");
      for (let r of [
        "checkout",
        "contact",
        "compare/1",
        "blog",
        "shop",
        "favorites",
        "product/2",
        "home",
      ]) {
        await p.evaluate((r) => (location.hash = r), r);
        await p.waitForTimeout(120);
        if (
          await p.evaluate(
            () =>
              document.documentElement.scrollWidth > innerWidth ||
              [...document.images].some((i) => !i.naturalWidth),
          )
        )
          console.error(width, r);
      }
      console.log(width, await p.title());
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
