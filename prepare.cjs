const sharp = require("sharp");
(async () => {
  await sharp("first.png").trim().resize(100).toFile("assets/logo.png");
  const cut = (name, left, top, width, height) =>
    sharp("reference.jpg")
      .extract({ left, top, width, height })
      .jpeg({ quality: 88 })
      .toFile("assets/" + name + ".jpg");
  await cut("hero", 0, 100, 735, 710);
  for (let i = 0; i < 3; i++)
    await cut("room" + i, 132 + i * 401, 1011, 378, 476);
  for (let i = 0; i < 8; i++)
    if (i !== 1)
      await cut(i, 102 + (i % 4) * 317, i < 4 ? 1692 : 2170, 281, 295);
  await sharp("second.png").resize(562, 590).jpeg().toFile("assets/1.jpg");
  await cut("gallery", 0, 3562, 1440, 717);
  await cut("studio", 994, 2810, 355, 480);
})();
