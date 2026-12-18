(() => {
  const icon = (name) => `assets/catalog-${name}.png`;
  const pic = (name) => `<img src="${icon(name)}" alt="">`;
  const photo = (i) =>
    i === 1 ? "assets/catalog-leviosa.jpg" : `assets/home-item${i}.webp`;
  const stars = (n) =>
    `<span class="ct-stars" aria-label="4.5 stars">★★★★★</span><span class="ct-count">${n} Review</span>`;
  function banner(title) {
    return `<div class="ct-banner">${title === "Shop" ? "" : '<img src="assets/logo.png" alt="">'}<h1>${title}</h1><a href="#home">Home</a> <i></i> ${title === "Shop" ? "Shop" : "Comparison"}</div>`;
  }
  const benefits = () =>
    `<div class="ct-benefits">${[
      ["quality", "High Quality", "crafted from top materials"],
      ["warranty", "Warranty Protection", "Over 2 years"],
      ["shipping", "Free Shipping", "Order over 150 $"],
      ["support", "24 / 7 Support", "Dedicated support"],
    ]
      .map(
        ([img, h, p]) =>
          `<div><img src="assets/editorial-${img}.png" alt=""><div><b>${h}</b>${p}</div></div>`,
      )
      .join("")}</div>`;
  function card(i) {
    const tag = ["-30%", "", "-50%", "New", "", "New", "-50%", "New"][i];
    return `<article class="ct-card"><a href="#product/${i}"><img src="${photo(i)}" alt="${products[i]}">${tag ? `<span class="ct-tag ${tag === "New" ? "ct-green" : ""}">${tag}</span>` : ""}<h3>${products[i]}</h3><p>${types[i]}</p><b>${money(prices[i])}</b>${tag?.startsWith("-") ? `<s>${money(i === 0 ? 3500 : 14000)}</s>` : ""}</a>
    <div><button data-add="${i}">Add to cart</button><button data-copy="${i}">${pic("share_icon")}Share</button><a href="#compare/${i}">${pic("compare_icon")}Compare</a><button data-like="${i}">${likes.includes(i) ? "♥" : pic("like_icon")}Like</button></div></article>`;
  }
  function shop() {
    return (
      banner("Shop") +
      `<div class="ct-bar"><div class="ct-wrap"><button data-filter aria-expanded="false">${pic("filter_icon")}Filter</button><button aria-label="Grid" data-layout="grid">${pic("grid_icon")}</button><button aria-label="List" data-layout="list">${pic("list_icon")}</button><span aria-live="polite"></span><label>Show<select aria-label="Show"><option>16</option><option>8</option><option>4</option></select></label><label>Short by<select aria-label="Sort"><option>Default</option><option>Price: low to high</option><option>Price: high to low</option></select></label></div></div>
  <div class="ct-wrap"><form class="ct-filters" hidden><input fs-list-field="title" placeholder="Search products" type="search" aria-label="Search products"><select fs-list-field="group" aria-label="Filter by room"><option value="">All</option>${rooms.map((r) => `<option>${r}</option>`).join("")}</select><button type="button" data-clear>Clear</button></form><div class="ct-grid"></div><div class="ct-pages"></div></div>` +
      benefits()
    );
  }
  function initShop(root) {
    const find = (s) => root.querySelector(s),
      filter = find(".ct-filters"),
      grid = find(".ct-grid"),
      pages = find(".ct-pages");
    const [size, sort, room] = root.querySelectorAll("select"),
      search = find("input");
    let page = 0,
      id = location.hash.split("/")[1];
    if (rooms[id]) {
      room.selectedIndex = Number(id) + 1;
      filter.hidden = false;
      find("[data-filter]").setAttribute("aria-expanded", "true");
    }
    const ids = Array.from({length:32},(_,j)=>j%4+(j>=16?4:0));
    let matches=ids;
    find('[data-clear]').onclick=()=>{
      search.value=room.value='';
      search.dispatchEvent(new Event('input',{bubbles:true}));
      room.dispatchEvent(new Event('input',{bubbles:true}));room.dispatchEvent(new Event('change',{bubbles:true}));
    };
    mountFilters(filter, ids.map(j=>[j,products[j],rooms[category[j]]]), result=>{matches=result;page=0;update()});
    function update() {
      const all=matches.slice();
      if (sort.selectedIndex)
        all.sort(
          (a, b) =>
            (prices[a] - prices[b]) * (sort.selectedIndex === 1 ? 1 : -1),
        );
      // The reference has 32 results but three pages; split the last 16 in two.
      const split = +size.value === 16 && all.length === 32;
      const count = split && page ? 8 : +size.value,
        start = split && page ? 16 + (page - 1) * 8 : page * count,
        total = split ? 3 : Math.ceil(all.length / count);
      find(".ct-bar span").textContent = all.length
        ? `Showing ${start + 1}–${Math.min(start + count, all.length)} of ${all.length} results`
        : "No products found.";
      grid.innerHTML = all
        .slice(start, start + count)
        .map(card)
        .join("");
      pages.innerHTML =
        total > 1
          ? Array.from(
              { length: total },
              (_, j) =>
                `<button data-page="${j}" aria-current="${page === j}">${j + 1}</button>`,
            ).join("") +
            `<button data-page="${(page + 1) % total}">Next</button>`
          : "";
    }
    root.oninput = () => {
      page = 0;
      update();
    };
    find("[data-filter]").onclick = (e) => {
      filter.hidden = !filter.hidden;
      e.currentTarget.setAttribute("aria-expanded", !filter.hidden);
      if (!filter.hidden) search.focus();
    };
    root
      .querySelectorAll("[data-layout]")
      .forEach(
        (b) =>
          (b.onclick = () =>
            grid.classList.toggle("ct-list", b.dataset.layout === "list")),
      );
    pages.onclick = (e) => {
      if (e.target.dataset.page !== undefined) {
        page = +e.target.dataset.page;
        update();
        find(".ct-bar").scrollIntoView();
      }
    };
    update();
  }
  const ideas = ["Leave space behind the chair so guests can pull it out without brushing the wall.","Pair two chairs with a small round table to create a breakfast nook beside a window.","Anchor the seating area with a rug that reaches under the front legs of the sofa.","Set up a spot for morning coffee on the terrace. Leave a clear route back to the door.","Set the lamp beside the bed so the switch is easy to reach without sitting up.","Keep the mug on a small tray beside your coffee maker, with room for a spoon and saucer.","Layer a folded throw across the foot of the bed to introduce a second texture.","Group the pot with a taller plant and protect the surface beneath it with a saucer."];
  const desc = "A generous sofa for shared evenings. Pair it with a low table and leave one side open for an easy path through the room.";
  function copyFor(i,p){
    const intro=p.other?ideas[i]:p.out?"Arrange the seats around a low table and leave a clear path from the terrace door.":desc;
    const tip=p.other?types[i]:"Sofa";
    return [`<p>${p.name} · ${tip}</p><p>${intro}</p>`,`<p>Collection: ${p.other?rooms[category[i]]:p.out?'Outdoor':'Living'}</p><p>Size and color options are illustrative. Check the maker’s dimensions and care label before buying a similar piece.</p>`];
  }
  const sofa = (out = false) => ({
    name: out ? "Outdoor Sofa Set" : "Asgaard Sofa",
    price: out ? "Rs. 224,000.00" : "Rs. 250,000.00",
    src: `assets/gallery-${out ? 0 : 4}.webp`,
    out,
  });
  const item = (i) => ({
    name: products[i],
    price: money(prices[i]),
    src: photo(i),
    other: true,
  });
  function product(i, p) {
    const name = p.other || p.out ? p.name : "Asgaard sofa";
    const images = [
      ...["outdoor", "outdoor2", "stuart", "sofa_mini"].map(icon),
      p.src,
    ];
    const share = encodeURIComponent(location.href);
    return `<div class="ct-crumb"><div class="ct-wrap"><a href="#home">Home</a><i></i><a href="#shop">Shop</a><i></i><span>${name}</span></div></div>
    <div class="ct-wrap ct-product"><div class="ct-gallery"><div>${images
      .slice(0, 4)
      .map(
        (src, j) =>
          `<button data-thumb="${j}" aria-label="View ${j + 1}"><img src="${src}" alt=""></button>`,
      )
      .join(
        "",
      )}</div><button class="ct-main" aria-label="Restore original image"><img src="${p.src}" alt="${name}"></button></div>
    <div><h1>${name}</h1><div class="ct-price">${p.price}</div><div class="ct-rating">${stars("5 Customer")}</div><p>${p.other ? types[i] : desc}</p>
    <div class="ct-opts">Size<div>${["L", "XL", "XS"].map((s) => `<button aria-pressed="${s === "L"}">${s}</button>`).join("")}</div></div>
    <div class="ct-opts">Color<div>${["#816dfa", "#000", "#b88e2f"].map((c, j) => `<button style="background:${c}" aria-label="${["Purple", "Black", "Gold"][j]}" aria-pressed="false"></button>`).join("")}</div></div>
    <div class="ct-actions"><div><button data-step="-1">-</button><input aria-label="Quantity" type="number" required min="1" max="99" value="1"><button data-step="1">+</button></div><button data-add="${i}">Add To Cart</button><a href="#compare${p.other ? "/" + i : ""}">＋ Compare</a></div>
    <dl>${["SKU", "Category", "Tags", "Share"].map((k, j) => `<dt>${k}</dt><dd>${["SS001", p.other ? rooms[category[i]] : "Sofas", p.other ? types[i] : "Sofa, Chair, Home, Shop", ["facebook", "linkedin", "twitter"].map((s, n) => `<a target="_blank" rel="noopener noreferrer" aria-label="${s}" href="https://${["www.facebook.com/sharer/sharer.php?u=", "www.linkedin.com/sharing/share-offsite/?url=", "twitter.com/intent/tweet?url="][n]}${share}">${pic(s)}</a>`).join("")][j]}</dd>`).join("")}</dl></div></div>
    <div class="ct-info"><div class="ct-tabs">${["Description", "Additional Information", "Reviews [5]"].map((s, j) => `<button aria-pressed="${!j}">${s}</button>`).join("")}</div><div class="ct-copy">${copyFor(i,p)[0]}</div><div class="ct-wrap ct-pair"><img src="assets/gallery-6.webp" alt="Sofa"><img src="assets/gallery-5.webp" alt="Sectional sofa"></div></div>
    <div class="ct-wrap ct-related"><h2>Related Products</h2><div class="ct-grid">${[0, 1, 2, 3].map(card).join("")}</div><a href="#shop">Show More</a></div>`;
  }
  function initProduct(root, copy) {
    const main = root.querySelector(".ct-main img"),
      original = main.src,
      qty = root.querySelector("input");
    main.parentElement.onclick = () => (main.src = original);
    root
      .querySelectorAll("[data-thumb]")
      .forEach((b) => (b.onclick = () => (main.src = `assets/gallery-${b.dataset.thumb}.webp`)));
    root
      .querySelectorAll("[data-step]")
      .forEach((b) => (b.onclick = () => qty.stepUp(+b.dataset.step)));
    root.querySelectorAll(".ct-opts button,.ct-tabs button").forEach(
      (b) =>
        (b.onclick = () => {
          for (const other of b.parentElement.children)
            other.setAttribute("aria-pressed", other === b);
          if (b.closest(".ct-tabs"))
            root.querySelector(".ct-copy").innerHTML = [
              ...copy,
              `<div class="ct-rating">${stars("5 Customer")}</div>`,
            ][[...b.parentElement.children].indexOf(b)];
        }),
    );
  }
  const groups = [
    [
      "General",
      ["Sales Package", "1 sectional sofa", "1 Three Seater, 2 Single Seater"],
      ["Model Number", "TFCBLIGRBL6SRHS", "DTUBLIGRBL568"],
      ["Secondary Material", "Solid Wood"],
      ["Configuration", "L-shaped"],
      ["Upholstery Material", "Fabric + Cotton"],
      ["Upholstery Color", "Bright Grey & Lion"],
    ],
    [
      "Product",
      ["Filling Material", "Foam", "Matte"],
      ["Finish Type", "Bright Grey & Lion"],
      ["Adjustable Headrest", "No", "yes"],
      ["Maximum Load Capacity", "280 KG", "300 KG"],
      ["Origin of Manufacture", "India"],
    ],
    [
      "Dimensions",
      ["Width", "265.32 cm"],
      ["Height", "76 cm"],
      ["Depth", "167.76 cm"],
      ["Weight", "45 KG", "65 KG"],
      ["Seat Height", "41.52 cm"],
      ["Leg Height", "5.46 cm"],
    ],
    [
      "Warranty",
      [
        "Warranty Summary",
        "1 Year Manufacturing Warranty",
        "1.2 Year Manufacturing Warranty",
      ],
      [
        "Warranty Service Type",
        ...["operations@trevifurniture.com", "support@xyz.com"].map(
          (email) =>
            `For Warranty Claims or Any Product Related Issues Please Email at ${email}`,
        ),
      ],
      [
        "Covered in Warranty",
        "Warranty Against Manufacturing Defect",
        "Warranty of the product is limited to manufacturing defects only.",
      ],
      [
        "Not Covered in Warranty",
        "The Warranty Does Not Cover Damages Due To Usage Of The Product Beyond Its Intended Use And Wear & Tear In The Natural Course Of Product Usage.",
      ],
      ["Domestic Warranty", "1 Year", "3 Months"],
    ],
  ];
  function comparison(i, a, j, b) {
    const pair = [a, b];
    return `<div class="ct-head"><div>Go to Product page for more Products<a href="#shop">View More</a></div>${pair.map((p, n) => `<div><a href="#product${p.other || p.out ? "/" + (n ? j : i) : ""}"><img src="${p.src}" alt="">${p.name}</a><p>${p.price}</p><div class="ct-rating">${p.out ? "4.2" : "4.7"}${stars(p.out ? 145 : 204)}</div></div>`).join("")}<label>Add A Product<select aria-label="Choose a Product"><option value="" disabled selected>Choose a Product</option>${products.map((n, k) => (k === i ? "" : `<option value="${k}">${n}</option>`)).join("")}</select></label></div>
      <div class="ct-table">${groups.map(([name, ...rows]) => `<h2>${name}</h2>${rows.map(([key, v, w]) => `<div><span>${key}</span>${pair.map((p, k) => `<span>${p.other ? (key === "Sales Package" ? types[k ? j : i] : "—") : p.out ? w || v : v}</span>`).join("")}</div>`).join("")}`).join("")}<div><span></span>${[i, j].map((k) => `<button data-add="${k}">Add To Cart</button>`).join("")}</div></div>`;
  }
  const indexFor = (regex, fallback) => {
    const n = products.findIndex((name) => regex.test(name));
    return n < 0 ? fallback : n;
  };
  function selected(i) {
    const primary = indexFor(/asgaard/i, 0),
      secondary = indexFor(/outdoor sofa/i, 3);
    const direct = !location.hash.includes("/") && i === 0;
    return [
      direct ? primary : i,
      direct || i === primary
        ? sofa()
        : /outdoor sofa/i.test(products[i])
          ? sofa(true)
          : item(i),
      secondary,
    ];
  }
  window.catalogView = (r, i = 0) => {
    const [id, a, second] = selected(i);
    const body =
      r === "shop"
        ? shop()
        : r === "product"
          ? product(id, a)
          : banner("Product Comparison") +
            `<div class="ct-scroll"><div class="ct-compare">${comparison(id, a, id === second ? 0 : second, id === second ? item(0) : sofa(true))}</div></div>` +
            benefits();
    return `<div class="ct ct-${r}-view">${body}</div>`;
  };
  window.initCatalog = (r, i = 0) => {
    const root = document.querySelector("main .ct");
    if (!root) return;
    if (r === "shop") initShop(root);
    if (r === "product") initProduct(root, copyFor(...selected(i)));
    if (r === "compare")
      root.onchange = (e) => {
        const [id, a] = selected(i),
          j = +e.target.value;
        root.querySelector(".ct-compare").innerHTML = comparison(
          id,
          a,
          j,
          selected(j)[1],
        );
        root.querySelector("select").value = j;
      };
    root.onclick = async (e) => {
      const button = e.target.closest("[data-copy]");
      if (!button) return;
      const url = new URL("#product/" + button.dataset.copy, location.href)
        .href;
      try {
        await navigator.clipboard.writeText(url);
        button.textContent = "Copied";
      } catch {
        window.prompt("Copy product link", url);
      }
    };
  };
})();