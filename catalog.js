(() => {
  const icon = (name) => `assets/catalog-${name}.png`;
  const pic = (name) => `<img src="${icon(name)}" alt="">`;
  const photo = i => productPhoto(i);
  const stars = (n) =>
    `<span class="ct-stars" aria-label="4.6 stars">★★★★★</span><span class="ct-count">${n} Reviews</span>`;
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
      `<div class="ct-bar"><div class="ct-wrap"><button data-filter aria-expanded="false">${pic("filter_icon")}Filter</button><button aria-label="Grid" data-layout="grid">${pic("grid_icon")}</button><button aria-label="List" data-layout="list">${pic("list_icon")}</button><span aria-live="polite"></span><label>Show<select aria-label="Show"><option>8</option><option>4</option><option>10</option></select></label><label>Sort by<select aria-label="Sort"><option>Default</option><option>Price: low to high</option><option>Price: high to low</option></select></label></div></div>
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
    const ids = products.map((_,i)=>i);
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
      const count=+size.value, start=page*count, total=Math.ceil(all.length/count);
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
  const ideas = ['Pull the chair up to a white table for a light dining nook.', 'Pair two chairs with a round breakfast table.', 'A low rug brings the tufted sofa into focus.', 'Keep the table within reach of both seats.', 'Position the shade beside your reading chair.', 'Pair the charcoal sofa with a small side table in a compact living room.', 'Add a light throw to soften the grey upholstery.', 'Let the orange sofa stand out against a warm white wall.'];
  const specs = [
    ['Oak and linen',48,82,52,'Spot clean','fits under our narrow dining table'],
    ['Ash and cotton',51,79,54,'Brush gently','works well at breakfast'],
    ['Fabric and foam',220,86,96,'Vacuum seams','has room for three on movie night'],
    ['Wood',110,42,60,'Use coasters','fits between our chairs'],
    ['Metal and linen',36,155,36,'Unplug before dusting','gives me soft reading light'],
    ['Charcoal fabric',170,82,85,'Vacuum seams','fits in my small apartment'],
    ['Woven fabric',215,86,95,'Brush gently','works with our glass table'],
    ['Orange upholstery',190,79,90,'Dust gently','brightens the room'],
    ['Wood and fabric',265.32,76,167.76,'Vacuum gently','makes a comfortable reading corner'],
    ['Teak and fabric',208,82,84,'Keep cushions dry','brings everyone together on the patio']
  ];
  const groups = [['General','Model','Product','Room','Material'],['Dimensions (sample)','Width','Height','Depth'],['Care','Cleaning']];
  function facts(i){
    const [material,w,h,d,care]=specs[i];
    return {Model:`FN-${String(i+1).padStart(3,'0')}`,Product:types[i],Room:rooms[category[i]],Material:material,Width:w+' cm',Height:h+' cm',Depth:d+' cm',Cleaning:care};
  }
  function copyFor(i,p){
    const f=facts(i);
    const reviews=[`The ${p.name} ${specs[i][5]}.`,`I measured out the ${f.Width} width first. The scale feels right.`,`The ${f.Material.toLowerCase()} looks warmer in afternoon light.`,`I would have liked more finish options for the ${p.name}.`,`The care instructions were handy: “${f.Cleaning}.”`];
    return [`<p>${p.name} · ${types[i]}</p><p>${ideas[i] || (i===8?'Pair the sectional with a low table and leave the open end clear.':'Arrange the seats around a low table and leave a clear path from the terrace door.')}</p>`,
      `<p>Sample specifications · ${f.Model}</p><p>Collection: ${f.Room} · ${f.Material}</p><p>Width: ${f.Width} · Height: ${f.Height} · Depth: ${f.Depth}</p><p>Care: ${f.Cleaning}.</p>`,
      `<p>Sample reviews for ${p.name} · 4.6 / 5</p>`+reviews.map((text,k)=>`<p data-review><strong>${['Mia','Alex','Sam','Jo','Kai'][k]} · ${[5,5,4,4,5][k]}/5</strong><br>${text}</p>`).join('')];
  }
  const item=i=>({name:products[i],price:money(prices[i]),src:photo(i),other:true});
  function product(i, p) {
    const name = p.other || p.out ? p.name : "Asgaard sofa";
    const images = [p.src,i===8?"assets/gallery-6.webp":p.src,p.src,p.src];
    const share = encodeURIComponent(location.href);
    return `<div class="ct-crumb"><div class="ct-wrap"><a href="#home">Home</a><i></i><a href="#shop">Shop</a><i></i><span>${name}</span></div></div>
    <div class="ct-wrap ct-product"><div class="ct-gallery"><div>${images
      .slice(0, 4)
      .map(
        (src, j) =>
          `<button data-thumb="${j}" data-zoom="${j===0 || (i===8 && j===1)?0:j}" aria-label="${["Full view",i===8?"Alternate layout":"Center detail","Left detail","Right detail"][j]}"><img src="${src}" alt=""></button>`,
      )
      .join(
        "",
      )}</div><button class="ct-main" aria-label="Restore original image"><img src="${p.src}" alt="${name}"></button></div>
    <div><h1>${name}</h1><div class="ct-price">${p.price}</div><div class="ct-rating">${stars("5 Sample")}</div><p>${types[i]}</p>
    <div class="ct-opts">Size<div>${["L", "XL", "XS"].map((s) => `<button aria-pressed="${s === "L"}">${s}</button>`).join("")}</div></div>
    <div class="ct-opts">Color<div>${["#816dfa", "#000", "#b88e2f"].map((c, j) => `<button style="background:${c}" aria-label="${["Purple", "Black", "Gold"][j]}" aria-pressed="false"></button>`).join("")}</div></div>
    <div class="ct-actions"><div><button data-step="-1">-</button><input aria-label="Quantity" type="number" required min="1" max="99" value="1"><button data-step="1">+</button></div><button data-add="${i}">Add To Cart</button><a href="#compare${p.other ? "/" + i : ""}">＋ Compare</a></div>
    <dl>${["SKU", "Category", "Tags", "Share"].map((k, j) => `<dt>${k}</dt><dd>${[facts(i).Model, p.other ? rooms[category[i]] : "Sofas", p.other ? types[i] : "Sofa, Chair, Home, Shop", ["facebook", "linkedin", "twitter"].map((s, n) => `<a target="_blank" rel="noopener noreferrer" aria-label="${s}" href="https://${["www.facebook.com/sharer/sharer.php?u=", "www.linkedin.com/sharing/share-offsite/?url=", "twitter.com/intent/tweet?url="][n]}${share}">${pic(s)}</a>`).join("")][j]}</dd>`).join("")}</dl></div></div>
    <div class="ct-info"><div class="ct-tabs">${["Description", "Additional Information", "Reviews [5]"].map((s, j) => `<button aria-pressed="${!j}">${s}</button>`).join("")}</div><div class="ct-copy">${copyFor(i,p)[0]}</div>${i===8?`<div class="ct-wrap ct-pair"><img src="assets/gallery-6.webp" alt="Sofa"><img src="assets/gallery-5.webp" alt="Sectional sofa"></div>`:""}</div>
    <div class="ct-wrap ct-related"><h2>Related Products</h2><div class="ct-grid">${products.map((_,k)=>k).filter(k=>k!==i).slice(0,4).map(card).join("")}</div><a href="#shop">Show More</a></div>`;
  }
  function initProduct(root, copy) {
    const main = root.querySelector(".ct-main img"),
      original = main.src,
      qty = root.querySelector("input");
    main.parentElement.onclick = () => {main.src=original;main.dataset.zoom="0"};
    root
      .querySelectorAll("[data-thumb]")
      .forEach((b) => (b.onclick = () => {main.src=b.querySelector("img").src; main.dataset.zoom=b.dataset.zoom;}));
    root
      .querySelectorAll("[data-step]")
      .forEach((b) => (b.onclick = () => qty.stepUp(+b.dataset.step)));
    root.querySelectorAll(".ct-opts button,.ct-tabs button").forEach(
      (b) =>
        (b.onclick = () => {
          for (const other of b.parentElement.children)
            other.setAttribute("aria-pressed", other === b);
          if (b.closest(".ct-tabs"))
            root.querySelector(".ct-copy").innerHTML = copy[[...b.parentElement.children].indexOf(b)];
        }),
    );
  }
  function comparison(i, a, j, b) {
    const pair = [a, b];
    return `<div class="ct-head"><div>Go to Product page for more Products<a href="#shop">View More</a></div>${pair.map((p, n) => `<div><a href="#product${p.other || p.out ? "/" + (n ? j : i) : ""}"><img src="${p.src}" alt="">${p.name}</a><p>${p.price}</p><div class="ct-rating">4.6${stars("5 Sample")}</div></div>`).join("")}<label>Add A Product<select aria-label="Choose a Product"><option value="" disabled selected>Choose a Product</option>${products.map((n, k) => (k === i ? "" : `<option value="${k}">${n}</option>`)).join("")}</select></label></div>
      <div class="ct-table">${groups.map(([name, ...rows]) => `<h2>${name}</h2>${rows.map((key) => `<div><span>${key}</span>${pair.map((p, k) => `<span>${facts(k ? j : i)[key]}</span>`).join("")}</div>`).join("")}`).join("")}<div><span></span>${[i, j].map((k) => `<button data-add="${k}">Add To Cart</button>`).join("")}</div></div>`;
  }
  function selected(i){
    const id=location.hash.includes('/')?i:8;
    return [id,item(id),id===9?8:9];
  }
  window.catalogView = (r, i = 0) => {
    const [id, a, second] = selected(i);
    const body =
      r === "shop"
        ? shop()
        : r === "product"
          ? product(id, a)
          : banner("Product Comparison") +
            `<div class="ct-scroll"><div class="ct-compare">${comparison(id, a, second,item(second))}</div></div>` +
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
          item(j),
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