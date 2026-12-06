(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const app = $("#app");
  const grid = $("#productGrid");
  const cartKey = "forma-cart-v1";
  let category = "All";
  let sort = "featured";
  let searchTerm = "";
  let toastTimer;

  const money = value => `$${Number(value).toFixed(2)}`;
  const readCart = () => {
    try { return JSON.parse(localStorage.getItem(cartKey) || "[]"); }
    catch { return []; }
  };
  const saveCart = cart => {
    localStorage.setItem(cartKey, JSON.stringify(cart));
    updateCartCount();
  };
  const updateCartCount = () => {
    $("#cartCount").textContent = readCart().reduce((sum, item) => sum + item.quantity, 0);
  };
  const showToast = message => {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2300);
  };
  const addToCart = id => {
    const cart = readCart();
    const found = cart.find(item => item.id === id);
    if (found) found.quantity += 1;
    else cart.push({id, quantity:1});
    saveCart(cart);
    showToast("Added to your bag");
  };
  const getProduct = id => window.PRODUCTS.find(product => product.id === Number(id));

  function productCard(product) {
    return `<article class="product-card">
      <a class="product-image" href="#/product/${product.id}" aria-label="View ${product.name}">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async">
        <span class="quick-view">View details ↗</span>
      </a>
      <div class="product-info"><div><p class="product-category">${product.category}</p><a href="#/product/${product.id}" class="product-name">${product.name}</a></div>
      <div class="price">${money(product.price)} ${product.oldPrice ? `<del>${money(product.oldPrice)}</del>` : ""}</div></div>
      <button class="add-button" data-add="${product.id}">Add to bag <span>＋</span></button>
    </article>`;
  }

  function filteredProducts() {
    let items = [...window.PRODUCTS];
    if (category !== "All") items = items.filter(item => item.category === category);
    if (searchTerm) items = items.filter(item => `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(searchTerm));
    if (sort === "low") items.sort((a,b) => a.price - b.price);
    if (sort === "high") items.sort((a,b) => b.price - a.price);
    return items;
  }
  function renderGrid() {
    if (!grid) return;
    const items = filteredProducts();
    grid.innerHTML = items.length ? items.map(productCard).join("") : `<p class="empty-state">No products found. Try another search.</p>`;
  }
  function setActiveFilter() {
    document.querySelectorAll(".filter-chip").forEach(button => button.classList.toggle("active", button.dataset.category === category));
  }
  function renderShopPage() {
    app.innerHTML = `<section class="page-heading"><p class="eyebrow">THE FULL EDIT</p><h1>Find your <em>everyday.</em></h1><p>Useful things, chosen with care.</p></section>
      <section class="shop-section shop-page"><div class="shop-tools"><div class="filters" id="categoryFilters"><button class="filter-chip ${category==="All"?"active":""}" data-category="All">All</button><button class="filter-chip ${category==="Home"?"active":""}" data-category="Home">Home</button><button class="filter-chip ${category==="Lighting"?"active":""}" data-category="Lighting">Lighting</button><button class="filter-chip ${category==="Accessories"?"active":""}" data-category="Accessories">Accessories</button></div><label class="sort-label">Sort by <select id="sortSelect"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div><div class="product-grid" id="productGrid"></div></section>`;
    grid = $("#productGrid");
    $("#sortSelect").value = sort;
    renderGrid();
  }
  function renderProductPage(id) {
    const product = getProduct(id);
    if (!product) return renderNotFound();
    app.innerHTML = `<div class="breadcrumbs"><a href="#/">Home</a> / <a href="#/shop">Shop</a> / ${product.name}</div>
      <section class="product-detail"><div class="detail-image"><img src="${product.image}" alt="${product.name}"></div>
      <div class="detail-copy"><p class="eyebrow">${product.category.toUpperCase()}</p><h1>${product.name}</h1><p class="detail-price">${money(product.price)}</p><p>${product.description}</p><p class="detail-meta">Colour: ${product.color}</p><button class="dark-button" data-add="${product.id}">Add to bag <span>＋</span></button><p class="shipping-note">Complimentary shipping on orders over $75.</p></div></section>`;
  }
  function renderCartPage() {
    const cart = readCart();
    const rows = cart.map(item => ({...item, product:getProduct(item.id)})).filter(item => item.product);
    const total = rows.reduce((sum,item) => sum + item.product.price * item.quantity, 0);
    app.innerHTML = `<section class="page-heading"><p class="eyebrow">YOUR SELECTION</p><h1>Your <em>bag.</em></h1></section>
      ${rows.length ? `<section class="cart-layout"><div class="cart-items">${rows.map(item => `<article class="cart-row"><img src="${item.product.image}" alt=""><div class="cart-product"><a href="#/product/${item.id}">${item.product.name}</a><small>${money(item.product.price)}</small><div class="quantity"><button data-qty="${item.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button data-qty="${item.id}" data-change="1" aria-label="Increase quantity">＋</button></div></div><strong>${money(item.product.price*item.quantity)}</strong><button class="remove-button" data-remove="${item.id}" aria-label="Remove ${item.product.name}">×</button></article>`).join("")}</div>
      <aside class="order-summary"><p class="eyebrow">ORDER SUMMARY</p><div><span>Subtotal</span><strong>${money(total)}</strong></div><div><span>Shipping</span><span>${total >= 75 ? "Complimentary" : "Calculated at checkout"}</span></div><hr><div class="summary-total"><span>Total</span><strong>${money(total)}</strong></div><button class="dark-button checkout-button" id="checkoutButton">Continue to checkout ↗</button><small>Demo checkout — no payment will be taken.</small></aside></section>` : `<div class="empty-cart"><div>♡</div><h2>Your bag is taking a little break.</h2><p>Find something useful and lovely for your space.</p><a class="dark-button" href="#/shop">Explore products ↗</a></div>`}`;
  }
  function renderAboutPage() {
    app.innerHTML = `<section class="about-page"><p class="eyebrow">OUR POINT OF VIEW</p><h1>Less, but <em>better.</em></h1><p class="about-lead">Forma is a considered collection of everyday objects. We look for honest materials, useful forms and pieces that feel right at home.</p><div class="about-image"></div><div class="about-columns"><div><h2>Made for real life.</h2><p>Not just for a perfect picture. We choose pieces that work hard, age well and make ordinary routines feel a little more special.</p></div><div><h2>Choose with care.</h2><p>Our small edit is intentional: fewer things, more thought, and a focus on timeless design over passing trends.</p></div></div><a class="dark-button" href="#/shop">Shop the collection ↗</a></section>`;
  }
  function renderNotFound() {
    app.innerHTML = `<section class="empty-cart"><h1>Page not found.</h1><p>That page may have moved.</p><a class="dark-button" href="#/">Back to home ↗</a></section>`;
  }
  function renderHome() {
    app.innerHTML = document.querySelector("#homeTemplate")?.innerHTML || app.innerHTML;
    // The landing page is the original document content; restore it from the saved template.
    if (window.HOME_HTML) app.innerHTML = window.HOME_HTML;
    grid = $("#productGrid");
    if (grid) renderGrid();
  }
  function route() {
    const path = location.hash.replace(/^#/, "") || "/";
    if (path === "/" || path === "") renderHome();
    else if (path === "/shop") renderShopPage();
    else if (path === "/cart") renderCartPage();
    else if (path === "/about") renderAboutPage();
    else if (path.startsWith("/product/")) renderProductPage(path.split("/")[2]);
    else renderNotFound();
    window.scrollTo({top:0,behavior:"smooth"});
    document.querySelectorAll("[data-link]").forEach(link => link.classList.toggle("nav-active", link.getAttribute("href") === `#${path}`));
  }

  // Preserve the landing page markup before the router takes control.
  window.HOME_HTML = app.innerHTML;
  document.addEventListener("click", event => {
    const add = event.target.closest("[data-add]");
    if (add) addToCart(Number(add.dataset.add));
    const filter = event.target.closest("[data-category]");
    if (filter) { category = filter.dataset.category; setActiveFilter(); renderGrid(); }
    const qty = event.target.closest("[data-qty]");
    if (qty) {
      const id = Number(qty.dataset.qty), delta = Number(qty.dataset.change);
      const cart = readCart().map(item => item.id === id ? {...item,quantity:item.quantity+delta} : item).filter(item => item.quantity > 0);
      saveCart(cart); renderCartPage();
    }
    const remove = event.target.closest("[data-remove]");
    if (remove) { saveCart(readCart().filter(item => item.id !== Number(remove.dataset.remove))); renderCartPage(); }
    if (event.target.id === "checkoutButton") showToast("Demo only — checkout is not connected.");
  });
  document.addEventListener("change", event => {
    if (event.target.id === "sortSelect") { sort = event.target.value; renderGrid(); }
  });
  $("#searchToggle").addEventListener("click", () => { $("#searchBar").hidden = false; $("#searchInput").focus(); });
  $("#closeSearch").addEventListener("click", () => { $("#searchBar").hidden = true; $("#searchInput").value = ""; searchTerm = ""; renderGrid(); });
  $("#searchInput").addEventListener("input", event => { searchTerm = event.target.value.trim().toLowerCase(); renderGrid(); });
  $("#menuToggle").addEventListener("click", () => $(".main-nav").classList.toggle("open"));
  window.addEventListener("hashchange", () => { $(".main-nav").classList.remove("open"); route(); });
  $("#year").textContent = new Date().getFullYear();
  updateCartCount();
  route();
})();
