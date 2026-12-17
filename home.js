(() => {
  const photo = (name, alt = "") =>
    `<img src="assets/home-${name}.webp" alt="${alt}">`;
  const ideas = [
    [-196, 0, 274],
    [94, 70, 451],
    [-196, 398, 381],
    [201, 398, 344],
    [561, 156, 295],
    [872, 99, 290],
    [1178, 14, 425],
    [872, 463, 178],
    [1066, 463, 258],
  ];
  const items = [
    ["Syltherine", "Stylish cafe chair", "2.500.000", "3.500.000"],
    ["Leviosa", "Stylish cafe chair", "2.500.000"],
    ["Lolito", "Luxury big sofa", "7.000.000", "14.000.000"],
    ["Respira", "Outdoor bar table and stool", "500.000", "New"],
    ["Grifo", "Night lamp", "1.500.000"],
    ["Muggo", "Small mug", "150.000", "New"],
    ["Pingky", "Cute bed set", "7.000.000", "14.000.000"],
    ["Potty", "Minimalist flower pot", "500.000", "New"],
  ];
  function product([name, description, price, old], i) {
    const fresh = old === "New";
    return `<article><a href="#product/${i}">
      ${photo("item" + i, name)}
      ${old ? `<span class="home-tag ${fresh ? "fresh" : ""}">${fresh ? "New" : i === 0 ? "-30%" : "-50%"}</span>` : ""}
      <h3>${name}</h3><p>${description}</p><b>Rp ${price}</b>${old && !fresh ? `<s>Rp ${old}</s>` : ""}</a>
      <div><button data-add="${i}">Add to cart</button><button data-home-share="${i}"><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="4" cy="8" r="2"/><circle cx="12" cy="3" r="2"/><circle cx="12" cy="13" r="2"/><path d="M12 3 4 8 12 13" stroke="currentColor" fill="none" stroke-width="1.6"/></svg>Share</button><a href="#compare/${i}">⇄ Compare</a><button data-like="${i}" aria-label="Save ${name}">${JSON.parse(localStorage.likes || "[]").includes(i) ? "♥" : "♡"}</button></div></article>`;
  }
  document.addEventListener("click", async (event) => {
    const target = event.target.closest("[data-home-share]");
    if (!target) return;
    const url = new URL("#product/" + target.dataset.homeShare, location.href)
      .href;
    try {
      await navigator.clipboard.writeText(url);
      target.textContent = "Copied";
    } catch {
      window.prompt("Copy link", url);
    }
  });
  const slides = [
    ["bedroom", "Bed Room", "Inner Peace"],
    ["desk", "Study", "Quiet Focus"],
    ["range0", "Dining", "Gather Together"],
    ["range1", "Living", "Slow Living"],
  ];
  window.roomSlide = (n = 0) => {
    const [image, label, title] = slides[n];
    const preview = (offset) => photo(slides[(n + offset) % slides.length][0]);
    const dots = slides
      .map(
        ([, room], i) =>
          `<button type="button" data-room="${i}" aria-current="${i === n}" aria-label="${i + 1}: ${room}"></button>`,
      )
      .join("");
    return `<div class="room-intro"><h2>50+ Beautiful rooms inspiration</h2><p>Our designer already made a lot of beautiful prototipe of rooms that inspire you</p><a class="btn" href="#shop">Explore More</a></div>
      <div class="room-focus">${photo(image, label)}<a href="#shop" aria-live="polite">0${n + 1}<i></i>${label}<strong>${title}</strong></a></div>
      <div class="room-preview">${preview(1)}</div>
      ${preview(2)}<div class="room-dots" role="group" aria-label="Choose room">${dots}</div>
      <button data-next aria-label="Next room"></button>`;
  };
  document.addEventListener("click", (event) => {
    const control = event.target.closest(
      ".home-slider [data-room], .home-slider [data-next]",
    );
    if (!control) return;
    const track = control.closest(".container-large");
    const current = Number(
      track.querySelector("[aria-current=true]").dataset.room,
    );
    const next = control.hasAttribute("data-next");
    const index = next
      ? (current + 1) % slides.length
      : Number(control.dataset.room);
    track.innerHTML = window.roomSlide(index);
    track
      .querySelector(next ? "[data-next]" : "[aria-current=true]")
      .focus({ preventScroll: true });
  });
  window.homeView =
    () => `<section class="hero home-hero"><div class="container-large"><div><b>New Arrival</b><h1>Discover Our<br>New Collection</h1><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.</p><a class="btn" href="#shop">BUY NOW</a></div></div></section>
    <section class="home-range"><h2>Browse The Range</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><div class="ranges">${["Dining", "Living", "Bedroom"].map((name, i) => `<a href="#shop/${i}">${photo("range" + i, name)}${name}</a>`).join("")}</div></section>
    <section class="home-products"><h2>Our Products</h2><div class="grid">${items.map(product).join("")}</div><a class="btn" href="#shop">Show More</a></section>
    <section class="slider home-slider"><div class="container-large">${window.roomSlide(0)}</div></section>
    <section class="home-ideas"><p>Share your setup with</p><h2>#FuniroFurniture</h2><div>${ideas.map(([x, y, w], i) => `<img src="assets/home-idea${i}.webp" alt="" style="left:${(x + 196) / 17.99}%;top:${y / 7.21}%;width:${w / 17.99}%">`).join("")}</div></section>`;
})();
