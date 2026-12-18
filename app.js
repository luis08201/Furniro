const $ = (s) => document.querySelector(s),
  main = $("main"),
  drawer = $("dialog");
const rooms = ["Dining", "Living", "Bedroom"],
  products = [
    "Syltherine",
    "Leviosa",
    "Lolito",
    "Respira",
    "Grifo",
    "Muggo",
    "Pingky",
    "Potty", "Asgaard Sofa", "Outdoor Sofa Set",
  ],
  prices = [2500, 2500, 7000, 500, 1500, 150, 7000, 500, 25000, 22400],
  types = [
    "Stylish cafe chair",
    "Stylish cafe chair",
    "Luxury big sofa",
    "Wood coffee table",
    "Floor lamp",
    "Compact grey sofa",
    "Grey lounge sofa",
    "Orange sofa", "Sectional sofa", "Patio seating set",
  ],
  category = [0, 0, 1, 1, 2, 1, 1, 1, 1, 1];
const productPhoto = i => ['assets/home-item0.webp','assets/catalog-leviosa.jpg',...Array.from({length:6},(_,j)=>`assets/home-item${j+2}.webp`),'assets/gallery-5.webp','assets/gallery-0.webp'][i];
let cart = JSON.parse(localStorage.cart || "{}"),
  likes = JSON.parse(localStorage.likes || "[]"),
  slide = 0;
const money = (n) => "Rp " + (n * 1000).toLocaleString("id-ID"),
  img = (n, t) => `<img src="assets/${n}.jpg" alt="Furniro ${t}">`,
  link = (route, t) => `<a class="btn" href="#${route}">${t}</a>`,
  section = (body, c = "") =>
    `<section class="${c}"><div class="container-large">${body}</div></section>`;
function cards(filter = () => true) {
  return (
    products
      .map((n, i) =>
        filter(i)
          ? `<article><a href="#product/${i}"><img src="${productPhoto(i)}" alt="${n}"><h3>${n}</h3><p>${types[i]}</p><b>${money(prices[i])}</b></a><div><button data-add="${i}">Add to cart</button><a href="#compare/${i}">Compare</a><button aria-label="Save ${n}" data-like="${i}">${likes.includes(i) ? "♥" : "♡"}</button></div></article>`
          : "",
      )
      .join("") || "No products found."
  );
}
function slider() {
  return `<div><h2>Room inspiration</h2><p>See how a chair, a lamp and a change of texture can transform a quiet corner.</p>${link("shop", "Explore More")}</div><div>${img(["room2", "studio", "room0"][slide], "room inspiration")}<button data-next aria-label="Next room"><span style="display:block">→</span></button></div>${img(["studio", "room0", "room2"][slide], "next room")}`;
}
function basket() {
  let keys = Object.keys(cart);
  return keys.length
    ? keys
        .map(
          (i) =>
            `<div class="line">${img(i, products[i])}<a href="#product/${i}">${products[i]}</a><button data-minus="${i}">−</button>${cart[i]}<button data-plus="${i}">+</button>${money(prices[i] * cart[i])}</div>`,
        )
        .join("") +
        `<h3>Subtotal　${money(keys.reduce((v, i) => v + prices[i] * cart[i], 0))}</h3>`
    : "<p>Your cart is empty.</p>";
}
function showCart() {
  drawer.innerHTML = window.drawerView();
  drawer.showModal();
}
function render() {
  window.disposeFilters?.();
  drawer.close();
  let [r = "home", id] = location.hash.slice(1).split("/");
  r = r || "home";
  let i = products[+id] ? +id : 0,
    title =
      {
        product: products[id === undefined ? 8 : i],
        compare: "Product Comparison",
        about: "About Furniro", payments: "Payment Options", returns: "Returns", privacy: "Privacy Policy",
      }[r] || r[0].toUpperCase() + r.slice(1);
  document.title = title + " | Furniro";
  document.body.dataset.view = r;
  const catalog = ["shop","product","compare"].includes(r);
  const editorial = ["blog","contact"].includes(r);
  const purchase = ["cart","checkout"].includes(r);
  if (catalog || editorial || purchase || r === "home") {
    document.querySelector('meta[name=description]').content = `Explore ${title} at Furniro — furniture and interiors.`;
    main.innerHTML = catalog ? window.catalogView(r,i) : editorial ? window.editorialView(r) : purchase ? window.purchaseView(r) : window.homeView();
    if (catalog) window.initCatalog(r,i);
    if (editorial) window.initEditorial(r);
    slide = 0;
    window.scrollTo(0,0);
    return;
  }
  $("meta[name=description]").content =
    `Explore ${title} at Furniro — furniture and interiors.`;
  let out = section(
    `<h1>${title.replace(/[<>]/g, "")}</h1><a href="#home">Home</a>　›　${title.replace(/[<>]/g, "")}`,
    "banner",
  );
  if (r === "home")
    out =
      section(
        `<div><b>New Arrival</b><h1>Discover Our<br>New Collection</h1><p>Explore woven chairs, warm wood tones and soft layers for a living room that feels like yours.</p>${link("shop", "BUY NOW")}</div>`,
        "hero",
      ) +
      section(
        `<h2>Browse The Range</h2><p>Find furniture for the way you eat, relax and rest.</p><div class="ranges">${rooms.map((n, j) => `<a href="#shop/${j}">${img("room" + j, n)}${n}</a>`).join("")}</div><h2>Our Products</h2><div class="grid">${cards()}</div>${link("shop", "Show More")}`,
        "center",
      ) +
      section(slider(), "slider") +
      section(
        `Share your setup with<h2>#FuniroFurniture</h2>${img("gallery", "interior gallery")}`,
        "center wide",
      );
  else if (["shop", "search", "favorites"].includes(r))
    out += section(
      `<div class="tools"><input type="search" aria-label="Search products" placeholder="Search products"><select aria-label="Filter by room"><option>All</option>${rooms.map((n) => `<option>${n}</option>`).join("")}</select><select aria-label="Sort"><option>Default</option><option>Price: low to high</option></select></div><div class="grid"></div>`,
    );
  else if (r === "product")
    out = section(
      `<a href="#shop">Shop　›</a><div class="split">${img(i, title)}<div><h1>${title}</h1><h3>${money(prices[i])}</h3>★★★★★<p>${types[i]} · ${rooms[category[i]]}</p><input aria-label="Quantity" type="number" min="1" max="99" value="1"><button class="btn" data-add="${i}">Add to cart</button> ${link("compare/" + i, "+ Compare")}</div></div><details open><summary>Description</summary>${types[i]} for the ${rooms[category[i]].toLowerCase()} collection.</details><h2>Related Products</h2><div class="grid">${cards((j) => j !== i && category[j] === category[i])}</div>`,
    );
  else if (r === "compare")
    out += section(
      `<label>Compare with <select>${products.map((n, j) => (j === i ? "" : `<option value="${j}">${n}</option>`)).join("")}</select></label><div class="grid"></div>`,
    );
  else if (r === "cart")
    out += section(
      basket() +
        link(
          Object.keys(cart).length ? "checkout" : "shop",
          Object.keys(cart).length ? "Check Out" : "Shop",
        ),
    );
  else if (["checkout", "contact"].includes(r)) {
    let pay = r === "checkout";
    out += section(
      `<div><h2>${pay ? "Billing details" : "Get In Touch With Us"}</h2><p>${pay ? "Demo checkout · No payment collected" : "400 University Drive Suite 200, Coral Gables, FL 33134 USA"}</p>${pay ? basket() : ""}</div><form><label>Your name<input required autocomplete="name"></label><label>Email address<input type="email" required></label>${pay ? "<label>Street address<input required></label><label>Town / City<input required></label><label>ZIP code<input required></label>" : "<label>Subject<input></label><label>Message<textarea required></textarea></label>"}<button class="btn" ${pay && !Object.keys(cart).length ? "disabled" : ""}>${pay ? "Place demo order" : "Submit"}</button></form>`,
      "columns",
    );
  } else if (r === "blog")
    out += section(
      [
        "A quieter dining room",
        "Layering natural textures",
        "Soft light at bedtime",
        "Choosing a chair",
        "An open living space",
        "Bedside essentials",
        "A place to gather",
      ]
        .map(
          (n, j) =>
            `<details><summary>${n}</summary>${img("room" + (j % 3), n)}<p>${["Leave room behind each chair so guests can move freely.", "Pair a woven rug with a smooth wood table for contrast.", "Use a shaded lamp below eye level to soften the light.", "Check the seat height against the underside of your table.", "Float the sofa away from the wall to create a walkway.", "Keep the nightstand clear except for a lamp and a book.", "A round table makes conversation easier in a small space."][j]}</p></details>`,
        )
        .join(""),
    );
  else if (["payments","returns","privacy","about"].includes(r)) {
    const pages = {
      about: [["A room starts with a routine", "Where do you put your coffee in the morning? Where do you sit to read? At Furniro, we start with those small habits and build a room around them."], ["How to use this collection", "Browse by room, save a favorite and compare pieces side by side. For a closer look at color, lighting and layout, visit our journal."], ["Inside the project", "Furniro is a portfolio storefront. You can explore the shopping experience without placing a real order.","blog","Read the journal"]],
      payments: [["Direct bank transfer", "Select this option to preview a bank transfer order. No transfer is initiated. Do not send money or enter banking details."],["Cash on delivery", "Choose this option to preview payment at the door. This demo does not dispatch goods or collect cash."],["Try checkout", "Use fictional billing details. Placing a demo order does not charge you.","checkout","View checkout"]],
      returns: [["Change your selection", "Open your cart to adjust quantities or remove an item with the bin icon. Review the updated subtotal before checkout.","cart","Review cart"],["After checkout", "This portfolio does not ship physical products. Demo orders require no cancellation, return label or refund."],["Bought an item elsewhere?", "Contact the retailer on your receipt for their return window and instructions. Do not mail items to the example address on this site."]],
      privacy: [["What stays in your browser", "Your cart and favorites use local storage so they remain available when you return on this device. Clear site data in your browser to remove both."],["Forms and checkout", "Use sample information only. The contact, newsletter and checkout forms demonstrate the interface. They do not send messages, register subscriptions or collect payments."],["Hosting and sharing", "GitHub Pages hosts this site and may log connection information such as your IP address. Opening a social sharing link sends the product URL to the selected service. Its privacy policy applies there."]]
    };
    out += section(pages[r].map(([heading,text,url,label])=>`<div class="reading-block"><h2>${heading}</h2><p>${text}</p>${url?`<a href="#${url}">${label} →</a>`:''}</div>`).join(''),'reading');
    if(r==='about') out+=section(slider(),'slider');
  } else out += section(slider(), "slider");
  main.innerHTML = out;
  if ($(".tools")) {
    let q = $(".tools input"),
      f = $(".tools select"),
      sort = $(".tools select:last-child");
    f.selectedIndex = rooms[id] ? +id + 1 : 0;
    function filter() {
      $(".grid").innerHTML = cards(
        (j) =>
          (r !== "favorites" || likes.includes(j)) &&
          (!f.selectedIndex || category[j] === f.selectedIndex - 1) &&
          products[j].toLowerCase().includes(q.value.toLowerCase()),
      );
      if (sort.selectedIndex)
        for (let a of $(".grid").children)
          a.style.order = prices[a.querySelector("[data-add]").dataset.add];
    }
    $(".tools").oninput = filter;
    filter();
    if (r === "search") q.focus();
  }
  if (r === "compare") {
    let sel = $("main select");
    sel.onchange = () =>
      ($(".grid").innerHTML = cards((j) => j === i || j === +sel.value));
    sel.onchange();
  }
  window.scrollTo(0, 0);
}
document.onclick = (e) => {
  let b = e.target.closest("button");
  if (e.target.closest("a")) drawer.close();
  if (!b) return;
  let d = b.dataset;
  if ("close" in d) drawer.close();
  if ("cart" in d) showCart();
  if ("next" in d && !$(".home-slider")) {
    slide = (slide + 1) % 3;
    window.changeRoom($(".slider .container-large"), slider(), 1);
  }
  if ("like" in d) {
    let j = +d.like;
    likes = likes.includes(j) ? likes.filter((k) => k !== j) : likes.concat(j);
    localStorage.likes = JSON.stringify(likes);
    b.textContent = likes.includes(j) ? "♥" : "♡";
    if (location.hash === "#favorites") render();
  }
  let j = d.add ?? d.plus ?? d.minus;
  if (j !== undefined) {
    let q = $("main input[type=number]");
    if (q && !q.reportValidity()) return;
    cart[j] =
      (cart[j] || 0) +
      (d.minus !== undefined ? -1 : d.add !== undefined && q ? +q.value : 1);
    if (!cart[j]) delete cart[j];
    localStorage.cart = JSON.stringify(cart);
    if (drawer.open || d.add !== undefined) showCart();
    else render();
  }
};
drawer.onclose = () => {
  if (
    ["#cart", "#checkout"].includes(location.hash) &&
    !drawer.open &&
    main.querySelector(".line")
  ) {
    let old = drawer.onclose;
    drawer.onclose = null;
    render();
    drawer.onclose = old;
  }
};
document.onsubmit = (e) => {
  e.preventDefault();
  e.target.textContent = "✓ Demo only. Nothing was sent or charged.";
};
window.onhashchange = render;
render();