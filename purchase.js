(() => {
  const rs = (value) =>
    "Rs. " + value.toLocaleString("en-US", { minimumFractionDigits: 2 });
  function basketData() {
    const items = Object.keys(cart)
      .filter(
        (id) =>
          /^\d+$/.test(id) &&
          products[id] &&
          Number.isSafeInteger(cart[id]) &&
          cart[id] > 0,
      )
      .map((id) => {
        const qty = cart[id],
          unit = id === "0" ? 250000 : id === "1" ? 270000 : prices[id] * 1000;
        const name = ["Asgaard sofa", "Casaliving Wood"][id] || products[id];
        const src =
          id === "0"
            ? "assets/purchase-sofa.webp"
            : `assets/home-item${id === "1" ? "5" : id}.webp`;
        const photo = `<a href="#product/${id}"><img src="${src}" alt="${name}"></a>`;
        const remove = `<button data-minus="${id}" data-purchase-remove aria-label="Remove ${name}"></button>`;
        return { id, qty, name, photo, remove, unit, amount: unit * qty };
      });
    return {
      items,
      total: rs(items.reduce((sum, item) => sum + item.amount, 0)),
    };
  }
  // Let app.js handle persistence and rendering for the last decrement.
  document.addEventListener(
    "click",
    (event) => {
      const button = event.target.closest("[data-purchase-remove]");
      if (button && cart[button.dataset.minus] > 1)
        cart[button.dataset.minus] = 1;
    },
    true,
  );
  const empty =
    '<p class="pur-empty">Your cart is empty. <a href="#shop">Shop</a></p>';
  window.drawerView = () => {
    const { items, total } = basketData();
    return `<div class="pur-drawer">
      <div class="pur-head"><h2>Shopping Cart</h2><button data-close aria-label="Close"><svg width="19" height="21" viewBox="0 0 19 21" fill="none" stroke="currentColor"><path d="M2 6h15v13H2zM6 6a3.5 4 0 0 1 7 0M7 10l5 5m0-5-5 5"/></svg></button></div>
      <div class="pur-list">${items.map(({ id, qty, photo, name, remove, unit }) => `<div>${photo}<div><a href="#product/${id}">${name}</a><p>${qty}<small>X</small><b>${rs(unit)}</b></p></div>${remove}</div>`).join("") || empty}</div>
      <div class="pur-sub">Subtotal <b>${total}</b></div>
      <div class="pur-links"><a href="#cart">Cart</a><a href="#checkout">Checkout</a><a href="#compare/${items[0]?.id || 0}">Comparison</a></div></div>`;
  };
  function cartPage({ items, total }) {
    return `<section class="pur-cart"><div>
      <div class="pur-row pur-labels"><span>Product</span><span>Price</span><span>Quantity</span><span>Subtotal</span></div>
      ${
        items
          .map(
            ({
              id,
              qty,
              photo,
              name,
              unit,
              amount,
              remove,
            }) => `<div class="pur-row line">${photo}<a href="#product/${id}">${name}</a><span>${rs(unit)}</span>
      <div class="pur-qty"><button data-minus="${id}" aria-label="Decrease ${name}">−</button><span>${qty}</span><button data-plus="${id}" aria-label="Increase ${name}">+</button></div><span>${rs(amount)}</span>${remove}</div>`,
          )
          .join("") || empty
      }</div>
      <div class="pur-totals"><h2>Cart Totals</h2><p>Subtotal <span>${total}</span></p><p>Total <b>${total}</b></p><a href="${items.length ? "#checkout" : "#shop"}">${items.length ? "Check Out" : "Shop"}</a></div></section>`;
  }
  function field(label, autocomplete, type = "text") {
    return `<label>${label}<input type="${type}" autocomplete="${autocomplete}" ${autocomplete === "organization" ? "" : "required"}></label>`;
  }
  function select(label, autocomplete, values) {
    return `<label>${label}<select autocomplete="${autocomplete}">${values
      .split("|")
      .map((v) => `<option>${v}</option>`)
      .join("")}</select></label>`;
  }
  function checkout({ items, total }) {
    return `<section class="pur-check"><form><div class="pur-fields"><h2>Billing details</h2>
      <div>${field("First Name", "given-name")}${field("Last Name", "family-name")}</div>
      ${field("Company Name (Optional)", "organization")}
      ${select("Country / Region", "country-name", "Sri Lanka")}
      ${field("Street address", "street-address")}${field("Town / City", "address-level2")}
      ${select("Province", "address-level1", "Western Province|Central Province|Eastern Province|North Central Province|Northern Province|North Western Province|Sabaragamuwa Province|Southern Province|Uva Province")}
      ${field("ZIP code", "postal-code")}${field("Phone", "tel", "tel")}${field("Email address", "email", "email")}
      <input aria-label="Additional information" placeholder="Additional information"></div>
      <div class="pur-order"><h2>Product <span>Subtotal</span></h2>
      ${items.map(({ name, qty, amount }) => `<div class="line"><span>${name} <small>X　${qty}</small></span><span>${rs(amount)}</span></div>`).join("") || empty}
      <div>Subtotal <span>${total}</span></div><div>Total <b>${total}</b></div>
      <div class="pur-method"><p>Direct Bank Transfer</p><p>Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.</p>
      <label><input type="radio" name="payment" value="bank" required>Direct Bank Transfer</label><label><input type="radio" name="payment" value="cash">Cash On Delivery</label></div>
      <p>Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <strong>privacy policy.</strong></p>
      <button ${items.length ? "" : "disabled"}>Place order</button></div></form></section>`;
  }
  window.purchaseView = (route) => {
    const title = route === "cart" ? "Cart" : "Checkout";
    const banner = `<section class="pur-banner"><img src="assets/logo.png" alt=""><h1>${title}</h1><div><a href="#home">Home</a><i></i>${title}</div></section>`;
    const benefits = [
      ["quality", "High Quality", "crafted from top materials"],
      ["warranty", "Warranty Protection", "Over 2 years"],
      ["shipping", "Free Shipping", "Order over 150 $"],
      ["support", "24 / 7 Support", "Dedicated support"],
    ];
    const strip = `<section class="pur-benefits">${benefits.map(([icon, heading, text]) => `<div><img src="assets/editorial-${icon}.png" alt=""><div><h3>${heading}</h3>${text}</div></div>`).join("")}</section>`;
    return (
      banner + (route === "cart" ? cartPage : checkout)(basketData()) + strip
    );
  };
})();
