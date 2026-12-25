// Wall Art Store — client-side storefront. No backend.
(function () {
  "use strict";
  var PRODUCTS = window.PRODUCTS || [];
  var FINISHES = window.FINISHES || [];
  var SIZES = window.SIZES || [];
  var CART_KEY = "wallart-cart-v1";

  function rs(n) { return "Rs " + Math.round(n).toLocaleString("en-PK"); }
  function finishById(id) { return FINISHES.find(function (f) { return f.id === id; }) || FINISHES[0]; }
  function sizeById(id) { return SIZES.find(function (s) { return s.id === id; }) || SIZES[1]; }
  function priceFor(p, sizeId) { return p.basePrice * sizeById(sizeId).multiplier; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // SVG previews — local, no external images. Colour = chosen finish.
  function artSVG(p, color, customText) {
    var c = color || "#1c1c1e";
    var t = customText || p.artText || "";
    var stroke = 'stroke="' + c + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"';
    var fill = 'fill="' + c + '"';
    if (p.art === "bismillah" || p.art === "calligraphy") {
      return '<svg viewBox="0 0 300 140" role="img" aria-label="' + esc(p.name) + '"><text x="150" y="82" text-anchor="middle" font-size="34" font-family="Georgia, serif" ' + fill + '>' + esc(t) + '</text><line x1="40" y1="112" x2="260" y2="112" ' + stroke + '/></svg>';
    }
    if (p.art === "hex") {
      return '<svg viewBox="0 0 300 140" role="img" aria-label="Geometric hexagon"><g ' + stroke + '><polygon points="150,15 205,45 205,95 150,125 95,95 95,45"/><polygon points="150,45 178,60 178,90 150,105 122,90 122,60"/></g></svg>';
    }
    if (p.art === "waves") {
      return '<svg viewBox="0 0 300 140" role="img" aria-label="Flowing waves"><g ' + stroke + '><path d="M20 45 Q75 15 130 45 T240 45 T280 45"/><path d="M20 75 Q75 45 130 75 T240 75 T280 75"/><path d="M20 105 Q75 75 130 105 T240 105 T280 105"/></g></svg>';
    }
    if (p.art === "arch") {
      return '<svg viewBox="0 0 300 140" role="img" aria-label="Minimalist arch"><g ' + stroke + '><path d="M90 125 V70 A60 60 0 0 1 210 70 V125"/><circle cx="150" cy="70" r="18"/></g></svg>';
    }
    if (p.art === "mountains") {
      return '<svg viewBox="0 0 300 140" role="img" aria-label="Mountain range"><g ' + stroke + '><path d="M20 120 L90 40 L140 95 L180 55 L280 120"/><circle cx="235" cy="42" r="16"/></g></svg>';
    }
    if (p.art === "tree") {
      return '<svg viewBox="0 0 300 140" role="img" aria-label="Tree of life"><g ' + stroke + '><path d="M150 125 V70"/><path d="M150 95 Q120 70 95 55"/><path d="M150 95 Q180 70 205 55"/><path d="M150 75 Q135 50 125 35"/><path d="M150 75 Q165 50 175 35"/><path d="M120 125 Q150 110 180 125"/></g></svg>';
    }
    if (p.art === "birds") {
      return '<svg viewBox="0 0 300 140" role="img" aria-label="Birds at sunset"><g ' + stroke + '><path d="M60 55 Q75 40 90 55 Q105 40 120 55"/><path d="M150 35 Q165 20 180 35 Q195 20 210 35"/><path d="M200 75 Q215 60 230 75 Q245 60 260 75"/><circle cx="150" cy="95" r="18"/></g></svg>';
    }
    // name / default
    return '<svg viewBox="0 0 300 140" role="img" aria-label="' + esc(p.name) + '"><text x="150" y="82" text-anchor="middle" font-size="36" font-family="Georgia, serif" ' + fill + '>' + esc(t || "Family") + '</text><line x1="40" y1="112" x2="260" y2="112" ' + stroke + '/></svg>';
  }

  // --- State ---
  var state = { category: "All", search: "", sort: "featured" };
  var currentProduct = null;
  var cart = loadCart();

  function loadCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }

  // --- Grid ---
  var grid = document.getElementById("grid");
  var noResults = document.getElementById("noResults");
  var filtersEl = document.getElementById("filters");

  function categories() {
    var out = ["All"];
    PRODUCTS.forEach(function (p) { if (out.indexOf(p.category) === -1) out.push(p.category); });
    return out;
  }
  function renderFilters() {
    filtersEl.innerHTML = categories().map(function (c) {
      return '<button type="button" class="pill' + (state.category === c ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
    }).join("");
    filtersEl.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () { state.category = b.getAttribute("data-cat"); renderFilters(); renderGrid(); });
    });
  }
  function filtered() {
    var q = state.search.trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) {
      var okCat = state.category === "All" || p.category === state.category;
      var okQ = !q || (p.name + " " + p.category + " " + p.description).toLowerCase().indexOf(q) !== -1;
      return okCat && okQ;
    });
    if (state.sort === "price-asc") list.sort(function (a, b) { return a.basePrice - b.basePrice; });
    if (state.sort === "price-desc") list.sort(function (a, b) { return b.basePrice - a.basePrice; });
    if (state.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    return list;
  }
  function renderGrid() {
    var list = filtered();
    noResults.hidden = list.length !== 0;
    grid.innerHTML = list.map(function (p) {
      return '<article class="card">' +
        '<div class="preview">' + artSVG(p, "#1c1c1e") + "</div>" +
        '<div class="card-body">' +
        '<span class="cat">' + esc(p.category) + "</span>" +
        "<h3>" + esc(p.name) + "</h3>" +
        "<p>" + esc(p.description) + "</p>" +
        '<div class="price-row"><span class="price">From ' + rs(p.basePrice * 0.7) + '</span>' + (p.badge ? '<span class="badge">' + esc(p.badge) + "</span>" : "") + "</div>" +
        '<div style="display:flex;gap:8px;margin-top:10px"><button type="button" class="btn" data-view="' + p.id + '" style="flex:1">View</button>' +
        '<button type="button" class="btn light" data-add="' + p.id + '">Add</button></div>' +
        "</div></article>";
    }).join("");
    grid.querySelectorAll("[data-view]").forEach(function (b) { b.addEventListener("click", function () { openProduct(b.getAttribute("data-view")); }); });
    grid.querySelectorAll("[data-add]").forEach(function (b) { b.addEventListener("click", function () { var p = PRODUCTS.find(function (x) { return x.id === b.getAttribute("data-add"); }); addToCart(p, "medium", "black", 1, ""); }); });
  }

  document.getElementById("search").addEventListener("input", function (e) { state.search = e.target.value; renderGrid(); });
  document.getElementById("sort").addEventListener("change", function (e) { state.sort = e.target.value; renderGrid(); });

  // --- Product modal ---
  var overlay = document.getElementById("overlay");
  var modal = document.getElementById("productModal");
  var modalFinish = document.getElementById("modalFinish");
  var modalSize = document.getElementById("modalSize");

  function fillSelects() {
    modalFinish.innerHTML = FINISHES.map(function (f) { return '<option value="' + f.id + '">' + esc(f.name) + "</option>"; }).join("");
    modalSize.innerHTML = SIZES.map(function (s) { return '<option value="' + s.id + '">' + esc(s.label) + "</option>"; }).join("");
    modalSize.value = "medium";
  }
  function updateModal() {
    if (!currentProduct) return;
    var f = finishById(modalFinish.value);
    var s = sizeById(modalSize.value);
    document.getElementById("modalPreview").innerHTML = artSVG(currentProduct, f.color);
    document.getElementById("modalPrice").textContent = rs(priceFor(currentProduct, s.id)) + "  •  " + f.name + "  •  " + s.label;
  }
  function openProduct(id) {
    currentProduct = PRODUCTS.find(function (p) { return p.id === id; });
    if (!currentProduct) return;
    fillSelects();
    document.getElementById("modalCat").textContent = currentProduct.category;
    document.getElementById("modalTitle").textContent = currentProduct.name;
    document.getElementById("modalDesc").textContent = currentProduct.description;
    document.getElementById("modalSpecs").textContent = currentProduct.material + " • Thickness " + currentProduct.thickness + " • " + currentProduct.mounting + ".";
    document.getElementById("modalQty").value = "1";
    updateModal();
    overlay.classList.add("open"); modal.classList.add("open");
  }
  function closeModal() { overlay.classList.remove("open"); modal.classList.remove("open"); document.getElementById("cartDrawer").classList.remove("open"); }
  document.getElementById("modalClose").addEventListener("click", closeModal);
  overlay.addEventListener("click", closeModal);
  modalFinish.addEventListener("change", updateModal);
  modalSize.addEventListener("change", updateModal);
  document.getElementById("modalAdd").addEventListener("click", function () {
    if (!currentProduct) return;
    addToCart(currentProduct, modalSize.value, modalFinish.value, parseInt(document.getElementById("modalQty").value, 10) || 1, "");
    closeModal(); openCart();
  });

  // --- Name builder ---
  var builderName = document.getElementById("builderName");
  var builderSize = document.getElementById("builderSize");
  var builderFinishes = document.getElementById("builderFinishes");
  var builderFinishId = "black";
  builderSize.innerHTML = SIZES.map(function (s) { return '<option value="' + s.id + '">' + esc(s.label) + "</option>"; }).join("");
  builderSize.value = "medium";
  builderFinishes.innerHTML = FINISHES.map(function (f) {
    return '<button type="button" class="swatch' + (f.id === "black" ? " active" : "") + '" data-f="' + f.id + '" style="background:' + f.swatch + '" title="' + esc(f.name) + '" aria-label="' + esc(f.name) + '"></button>';
  }).join("");
  function updateBuilder() {
    var name = builderName.value.trim() || "Family";
    var f = finishById(builderFinishId);
    var s = sizeById(builderSize.value);
    var custom = PRODUCTS.find(function (p) { return p.id === "custom-family-name"; });
    document.getElementById("builderPreviewName").textContent = name;
    document.getElementById("builderPreviewName").style.color = f.color;
    document.getElementById("builderPreviewMeta").textContent = f.name + " • " + s.label;
    document.getElementById("builderPrice").textContent = rs(priceFor(custom, s.id));
    builderFinishes.querySelectorAll(".swatch").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-f") === builderFinishId); });
  }
  builderName.addEventListener("input", updateBuilder);
  builderSize.addEventListener("change", updateBuilder);
  builderFinishes.querySelectorAll(".swatch").forEach(function (b) { b.addEventListener("click", function () { builderFinishId = b.getAttribute("data-f"); updateBuilder(); }); });
  document.getElementById("builderAdd").addEventListener("click", function () {
    var custom = PRODUCTS.find(function (p) { return p.id === "custom-family-name"; });
    addToCart(custom, builderSize.value, builderFinishId, 1, builderName.value.trim() || "Family");
    openCart();
  });

  // --- Cart ---
  var cartBtn = document.getElementById("cartBtn");
  var cartDrawer = document.getElementById("cartDrawer");
  function cartCount() { return cart.reduce(function (n, i) { return n + i.qty; }, 0); }
  function cartSubtotal() { return cart.reduce(function (n, i) { return n + i.unitPrice * i.qty; }, 0); }
  function addToCart(p, sizeId, finishId, qty, customText) {
    var s = sizeById(sizeId), f = finishById(finishId);
    var key = p.id + "|" + sizeId + "|" + finishId + "|" + (customText || "");
    var existing = cart.find(function (i) { return i.key === key; });
    if (existing) { existing.qty += qty; }
    else {
      cart.push({ key: key, id: p.id, name: p.name + (customText ? " — “" + customText + "”" : ""), category: p.category, size: s.label, finish: f.name, unitPrice: priceFor(p, sizeId), qty: qty, art: p.art, artText: customText || p.artText, color: f.color });
    }
    saveCart(); renderCart();
  }
  function renderCart() {
    document.getElementById("cartCount").textContent = cartCount();
    var box = document.getElementById("cartItems");
    var totals = document.getElementById("cartTotals");
    var checkout = document.getElementById("checkoutArea");
    var done = document.getElementById("orderDone");
    if (cart.length === 0) {
      box.innerHTML = '<p class="empty">Your cart is empty.</p>';
      totals.hidden = true; checkout.hidden = true;
      return;
    }
    done.hidden = true;
    box.innerHTML = cart.map(function (item, idx) {
      return '<div class="cart-item"><div class="thumb">' + artSVG({ art: item.art, artText: item.artText, name: item.name }, item.color) + '</div>' +
        "<div style='flex:1'><h4>" + esc(item.name) + "</h4><p>" + esc(item.finish) + " • " + esc(item.size) + "</p><p>" + rs(item.unitPrice) + " each</p>" +
        '<div class="qty"><button type="button" data-dec="' + idx + '" aria-label="Decrease quantity">−</button><span>' + item.qty + '</span><button type="button" data-inc="' + idx + '" aria-label="Increase quantity">+</button>' +
        '<button type="button" data-del="' + idx + '" style="width:auto;border-radius:999px;padding:2px 10px;margin-left:8px">Remove</button></div></div></div>';
    }).join("");
    var sub = cartSubtotal();
    var delivery = sub >= window.FREE_DELIVERY_OVER ? 0 : window.DELIVERY_FEE;
    document.getElementById("cartSubtotal").textContent = rs(sub);
    document.getElementById("cartDelivery").textContent = delivery === 0 ? "Free" : rs(delivery);
    document.getElementById("cartTotal").textContent = rs(sub + delivery);
    totals.hidden = false; checkout.hidden = false;
    box.querySelectorAll("[data-inc]").forEach(function (b) { b.addEventListener("click", function () { cart[+b.getAttribute("data-inc")].qty += 1; saveCart(); renderCart(); }); });
    box.querySelectorAll("[data-dec]").forEach(function (b) { b.addEventListener("click", function () { var i = cart[+b.getAttribute("data-dec")]; i.qty -= 1; if (i.qty <= 0) cart.splice(+b.getAttribute("data-dec"), 1); saveCart(); renderCart(); }); });
    box.querySelectorAll("[data-del]").forEach(function (b) { b.addEventListener("click", function () { cart.splice(+b.getAttribute("data-del"), 1); saveCart(); renderCart(); }); });
  }
  function openCart() { renderCart(); overlay.classList.add("open"); cartDrawer.classList.add("open"); }
  cartBtn.addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", closeModal);
  document.getElementById("continueShopping").addEventListener("click", closeModal);

  document.getElementById("placeOrder").addEventListener("click", function () {
    var name = document.getElementById("custName").value.trim();
    var phone = document.getElementById("custPhone").value.trim();
    var city = document.getElementById("custCity").value.trim();
    var addr = document.getElementById("custAddress").value.trim();
    var err = document.getElementById("checkoutError");
    if (!name || !phone || !city || !addr || cart.length === 0) { err.hidden = false; return; }
    err.hidden = true;
    var pay = (document.querySelector('input[name="pay"]:checked') || {}).value || "Cash on delivery";
    var sub = cartSubtotal();
    var delivery = sub >= window.FREE_DELIVERY_OVER ? 0 : window.DELIVERY_FEE;
    var orderNo = "WA-" + Math.floor(1000 + Math.random() * 9000);
    document.getElementById("orderText").textContent = "Order " + orderNo + " • Total " + rs(sub + delivery) + " • " + pay + " • Deliver to " + name + ", " + city + ". " +
      (pay === "Bank transfer" ? "Bank details will be shared with you after this order." : "Please keep cash ready on delivery.");
    document.getElementById("checkoutArea").hidden = true;
    document.getElementById("cartTotals").hidden = true;
    document.getElementById("cartItems").innerHTML = "";
    document.getElementById("orderDone").hidden = false;
    cart = []; saveCart(); renderCart();
    // renderCart hides the confirmation if cart is empty, so re-show it:
    document.getElementById("orderDone").hidden = false;
    document.getElementById("cartCount").textContent = "0";
  });

  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  renderFilters(); renderGrid(); updateBuilder(); renderCart();
})();
