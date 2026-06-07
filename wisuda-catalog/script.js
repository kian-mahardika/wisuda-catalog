const CONFIG = {
  whatsappNumber: "6281234567890",
  poDate: "1-15 Oktober 2026",
  currencyLocale: "id-ID"
};

const products = [
  {
    id: "selendang-wisuda",
    name: "Selendang Wisuda",
    category: "Graduation Needs",
    price: 90000,
    image: "assets/selendang-wisuda.png",
    specs: ["Warna maroon", "Aksen gold", "Custom Wisuda 2026"],
    description: "Selendang wisuda eksklusif untuk melengkapi momen kelulusan."
  },
  {
    id: "plakat-akrilik",
    name: "Plakat Akrilik",
    category: "Graduation Needs",
    price: 165000,
    image: "assets/plakat-akrilik.png",
    specs: ["Akrilik premium", "Box eksklusif", "Desain PKN STAN"],
    description: "Plakat akrilik sebagai kenang-kenangan resmi untuk wisudawan dan keluarga."
  },
  {
    id: "tshirt-wisuda",
    name: "T-shirt Wisuda",
    category: "T-Shirt",
    price: 100000,
    image: "assets/tshirt-wisuda.png",
    specs: ["100% Cotton Combed 30s", "Sablon plastisol", "Size S, M, L, XL, XXL"],
    description: "T-shirt bertema Wisuda PKN STAN 2026 dengan desain clean dan memorable."
  },
  {
    id: "tshirt-staners",
    name: "T-shirt STANERS",
    category: "T-Shirt",
    price: 100000,
    image: "assets/tshirt-staners.png",
    specs: ["100% Cotton Combed 30s", "Sablon plastisol", "Size S, M, L, XL, XXL"],
    description: "T-shirt STANERS dengan nuansa campus pride yang kuat."
  },
  {
    id: "tshirt-crayon",
    name: "T-shirt CRAYON",
    category: "T-Shirt",
    price: 100000,
    image: "assets/tshirt-crayon.png",
    specs: ["100% Cotton Combed 30s", "Sablon plastisol", "Size S, M, L, XL, XXL"],
    description: "T-shirt dengan ilustrasi playful untuk mahasiswa dan fresh graduate."
  },
  {
    id: "tshirt-oversized",
    name: "T-shirt OVERSIZED",
    category: "T-Shirt",
    price: 100000,
    image: "assets/tshirt-oversized.png",
    specs: ["100% Cotton Combed 30s", "Sablon plastisol", "Size S, M, L, XL, XXL"],
    description: "T-shirt oversized dengan desain maroon elegan dan modern."
  },
  {
    id: "totebag-bunga",
    name: "Totebag Bunga",
    category: "Totebag",
    price: 95000,
    image: "assets/totebag-bunga.png",
    specs: ["Bahan canvas", "Penutup resleting", "Available colors"],
    description: "Totebag canvas dengan desain bunga yang cocok sebagai keepsake wisuda."
  },
  {
    id: "totebag-pknstan",
    name: "Totebag PKN STAN",
    category: "Totebag",
    price: 95000,
    image: "assets/totebag-pknstan.png",
    specs: ["Bahan canvas", "Penutup resleting", "Available colors"],
    description: "Totebag simpel dengan identitas PKN STAN yang tegas dan clean."
  },
  {
    id: "totebag-kucing",
    name: "Totebag Kucing",
    category: "Totebag",
    price: 95000,
    image: "assets/totebag-kucing.png",
    specs: ["Bahan canvas", "Penutup resleting", "Available colors"],
    description: "Totebag lucu dengan karakter kucing untuk vibe mahasiswa PKN STAN."
  },
  {
    id: "mug-limited",
    name: "Limited Mugs",
    category: "Mugs",
    price: 25000,
    image: "assets/mug-limited.png",
    specs: ["Keramik", "Tahan panas dan dingin", "Nyaman untuk aktivitas sehari-hari"],
    description: "Mug keramik untuk menemani aktivitas sehari-hari dan menjadi kenangan Wisuda PKN STAN 2026."
  },
  {
    id: "sticker-vinyl",
    name: "Sticker Vinyl",
    category: "Accessories",
    price: 15000,
    image: "assets/sticker-vinyl.png",
    specs: ["Bahan vinyl", "Print laser", "Tahan air", "Available many design"],
    description: "Sticker vinyl bertema Wisuda PKN STAN 2026 dengan banyak desain."
  },
  {
    id: "sticker-pack",
    name: "Sticker Pack",
    category: "Accessories",
    price: 15000,
    image: "assets/sticker-pack.png",
    specs: ["Bahan vinyl", "Print laser", "Tahan air"],
    description: "Sticker pack eksklusif untuk laptop, tumbler, dan barang pribadi."
  },
  {
    id: "keychain",
    name: "Keychain",
    category: "Accessories",
    price: 15000,
    image: "assets/keychain.png",
    specs: ["Desain Wisuda 2026", "Ring keychain", "Desain PKN STAN"],
    description: "Gantungan kunci bertema Wisuda PKN STAN 2026 yang ringkas dan memorable."
  },
  {
    id: "plushie-keychain",
    name: "Plushie Keychain",
    category: "Accessories",
    price: 20000,
    image: "assets/plushie-keychain.png",
    specs: ["Desain kucing", "Ring keychain", "Lucu dan collectible"],
    description: "Plushie keychain kucing yang playful dan cocok untuk mahasiswa."
  }
];

const categories = ["All", "Graduation Needs", "T-Shirt", "Totebag", "Mugs", "Accessories"];
let activeCategory = "All";
let searchKeyword = "";
let highlightIds = [];
let modalQty = 1;
let activeModalProduct = null;
let cart = loadCart();

const els = {
  categoryChips: document.getElementById("categoryChips"),
  searchInput: document.getElementById("searchInput"),
  productGrid: document.getElementById("productGrid"),
  resultCount: document.getElementById("resultCount"),
  emptyState: document.getElementById("emptyState"),
  overlay: document.getElementById("overlay"),
  productModal: document.getElementById("productModal"),
  modalContent: document.getElementById("modalContent"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  topCartCount: document.getElementById("topCartCount"),
  miniCart: document.getElementById("miniCart"),
  miniCartItems: document.getElementById("miniCartItems"),
  miniCartTotal: document.getElementById("miniCartTotal"),
  miniWaBtn: document.getElementById("miniWaBtn"),
  cartDrawer: document.getElementById("cartDrawer"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartItems: document.getElementById("cartItems"),
  drawerItemCount: document.getElementById("drawerItemCount"),
  drawerTotal: document.getElementById("drawerTotal"),
  drawerWaBtn: document.getElementById("drawerWaBtn"),
  clearCartBtn: document.getElementById("clearCartBtn"),
  toast: document.getElementById("toast"),
  poDateText: document.getElementById("poDateText"),
  footerWa: document.getElementById("footerWa")
};

function formatRupiah(value) {
  return new Intl.NumberFormat(CONFIG.currencyLocale, {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value).replace(/\s/g, "");
}

function safeText(text) {
  const span = document.createElement("span");
  span.textContent = text;
  return span.innerHTML;
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("wisudaCart") || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch (error) {
    return {};
  }
}

function saveCart() {
  localStorage.setItem("wisudaCart", JSON.stringify(cart));
}

function getProduct(id) {
  return products.find(product => product.id === id);
}

function getCartRows() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ product: getProduct(id), qty }))
    .filter(row => row.product && row.qty > 0);
}

function getCartTotals() {
  const rows = getCartRows();
  return rows.reduce((acc, row) => {
    acc.items += row.qty;
    acc.total += row.product.price * row.qty;
    return acc;
  }, { items: 0, total: 0 });
}

function makeImage(src, alt, className = "") {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  if (className) img.className = className;
  img.loading = "lazy";
  img.onerror = () => {
    const fallback = document.createElement("div");
    fallback.className = "image-fallback";
    fallback.textContent = alt;
    img.replaceWith(fallback);
  };
  return img;
}

function renderChips() {
  els.categoryChips.innerHTML = "";
  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `chip${category === activeCategory ? " active" : ""}`;
    button.textContent = category;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      highlightIds = [];
      renderChips();
      renderProducts();
    });
    els.categoryChips.appendChild(button);
  });
}

function filteredProducts() {
  const keyword = searchKeyword.trim().toLowerCase();
  return products.filter(product => {
    const categoryMatch = activeCategory === "All" || product.category === activeCategory;
    const searchMatch = !keyword ||
      product.name.toLowerCase().includes(keyword) ||
      product.category.toLowerCase().includes(keyword) ||
      product.specs.join(" ").toLowerCase().includes(keyword);
    return categoryMatch && searchMatch;
  });
}

function renderProducts() {
  const list = filteredProducts();
  els.productGrid.innerHTML = "";
  els.resultCount.textContent = `${list.length} produk`;
  els.emptyState.hidden = list.length > 0;

  list.forEach(product => {
    const card = document.createElement("article");
    card.className = `product-card${highlightIds.includes(product.id) ? " highlight" : ""}`;
    card.dataset.productId = product.id;
    card.innerHTML = `
      <div class="product-media"></div>
      <div class="product-body">
        <span class="category-label">${safeText(product.category)}</span>
        <h3>${safeText(product.name)}</h3>
        <div class="price">${formatRupiah(product.price)}</div>
        <ul class="specs">${product.specs.slice(0, 2).map(spec => `<li>${safeText(spec)}</li>`).join("")}</ul>
        <div class="card-actions">
          <button class="btn btn-outline detail-btn" type="button" data-id="${product.id}">Detail</button>
          <button class="btn btn-primary add-btn" type="button" data-id="${product.id}">Tambah</button>
        </div>
      </div>
    `;
    card.querySelector(".product-media").appendChild(makeImage(product.image, product.name));
    els.productGrid.appendChild(card);
  });
}

function addToCart(id, qty = 1) {
  cart[id] = (cart[id] || 0) + qty;
  saveCart();
  updateCartUI();
  const product = getProduct(id);
  showToast(`${product ? product.name : "Produk"} ditambahkan ke keranjang.`);
}

function setCartQty(id, qty) {
  if (qty <= 0) {
    delete cart[id];
  } else {
    cart[id] = qty;
  }
  saveCart();
  updateCartUI();
}

function clearCart() {
  cart = {};
  saveCart();
  updateCartUI();
  showToast("Keranjang dikosongkan.");
}

function generateWhatsAppLink() {
  const rows = getCartRows();
  const total = getCartTotals().total;

  const lines = [
    "Halo Admin Wisuda PKN STAN 2026, saya ingin memesan:",
    ""
  ];

  if (rows.length === 0) {
    lines.push("Belum ada produk yang dipilih.");
  } else {
    rows.forEach((row, index) => {
      const subtotal = row.product.price * row.qty;
      lines.push(`${index + 1}. ${row.product.name} x ${row.qty} - ${formatRupiah(subtotal)}`);
    });
  }

  lines.push(
    "",
    `Total: ${formatRupiah(total)}`,
    "",
    "Nama:",
    "Program Studi:",
    "Nomor HP:",
    "Catatan:"
  );

  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function updateCartUI() {
  const { items, total } = getCartTotals();
  els.topCartCount.textContent = items;
  els.miniCart.hidden = items === 0;
  els.miniCartItems.textContent = `${items} item`;
  els.miniCartTotal.textContent = formatRupiah(total);
  els.drawerItemCount.textContent = `${items} item`;
  els.drawerTotal.textContent = formatRupiah(total);
  els.miniWaBtn.href = generateWhatsAppLink();
  els.drawerWaBtn.href = generateWhatsAppLink();

  const rows = getCartRows();
  els.cartItems.innerHTML = "";

  if (rows.length === 0) {
    els.cartItems.innerHTML = `<div class="cart-empty">Keranjang masih kosong. Pilih produk favoritmu dulu.</div>`;
    return;
  }

  rows.forEach(row => {
    const item = document.createElement("article");
    item.className = "cart-item";
    item.innerHTML = `
      <div class="cart-thumb"></div>
      <div>
        <h3>${safeText(row.product.name)}</h3>
        <p>${formatRupiah(row.product.price * row.qty)}</p>
        <div class="qty-row" aria-label="Atur jumlah ${safeText(row.product.name)}">
          <button class="qty-btn" type="button" data-action="minus" data-id="${row.product.id}" aria-label="Kurangi ${safeText(row.product.name)}">-</button>
          <strong>${row.qty}</strong>
          <button class="qty-btn" type="button" data-action="plus" data-id="${row.product.id}" aria-label="Tambah ${safeText(row.product.name)}">+</button>
          <button class="remove-btn" type="button" data-action="remove" data-id="${row.product.id}">Hapus</button>
        </div>
      </div>
    `;
    item.querySelector(".cart-thumb").appendChild(makeImage(row.product.image, row.product.name));
    els.cartItems.appendChild(item);
  });
}

function openProductModal(id) {
  const product = getProduct(id);
  if (!product) return;

  activeModalProduct = product;
  modalQty = 1;
  els.modalContent.innerHTML = `
    <article class="modal-product">
      <div class="modal-image"></div>
      <div class="modal-meta">
        <span class="category-label">${safeText(product.category)}</span>
        <h2 id="modalTitle">${safeText(product.name)}</h2>
        <div class="price">${formatRupiah(product.price)}</div>
        <ul class="modal-specs">${product.specs.map(spec => `<li>${safeText(spec)}</li>`).join("")}</ul>
        <p>${safeText(product.description)}</p>
        <div class="modal-actions">
          <div class="qty-picker" aria-label="Pilih jumlah produk">
            <button class="qty-btn" id="modalQtyMinus" type="button" aria-label="Kurangi jumlah">-</button>
            <output id="modalQtyValue">1</output>
            <button class="qty-btn" id="modalQtyPlus" type="button" aria-label="Tambah jumlah">+</button>
          </div>
          <button class="btn btn-primary" id="modalAddBtn" type="button">Tambah ke Keranjang</button>
        </div>
      </div>
    </article>
  `;
  els.modalContent.querySelector(".modal-image").appendChild(makeImage(product.image, product.name));
  openSheet(els.productModal);
}

function closeProductModal() {
  closeSheet(els.productModal);
  activeModalProduct = null;
}

function openCartDrawer() {
  updateCartUI();
  openSheet(els.cartDrawer);
}

function closeCartDrawer() {
  closeSheet(els.cartDrawer);
}

function openSheet(sheet) {
  els.overlay.hidden = false;
  document.body.classList.add("no-scroll");
  sheet.classList.add("open");
  sheet.setAttribute("aria-hidden", "false");
}

function closeSheet(sheet) {
  sheet.classList.remove("open");
  sheet.setAttribute("aria-hidden", "true");
  if (!els.productModal.classList.contains("open") && !els.cartDrawer.classList.contains("open")) {
    els.overlay.hidden = true;
    document.body.classList.remove("no-scroll");
  }
}

function closeAllSheets() {
  closeProductModal();
  closeCartDrawer();
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    els.toast.hidden = true;
  }, 1800);
}

function highlightBundle(ids) {
  activeCategory = "All";
  searchKeyword = "";
  els.searchInput.value = "";
  highlightIds = ids;
  renderChips();
  renderProducts();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
  showToast("Isi paket ditandai di katalog.");
  window.setTimeout(() => {
    highlightIds = [];
    renderProducts();
  }, 3200);
}

function setupEvents() {
  els.searchInput.addEventListener("input", event => {
    searchKeyword = event.target.value;
    highlightIds = [];
    renderProducts();
  });

  els.productGrid.addEventListener("click", event => {
    const detailBtn = event.target.closest(".detail-btn");
    const addBtn = event.target.closest(".add-btn");
    if (detailBtn) openProductModal(detailBtn.dataset.id);
    if (addBtn) addToCart(addBtn.dataset.id, 1);
  });

  els.modalContent.addEventListener("click", event => {
    if (event.target.id === "modalQtyMinus") {
      modalQty = Math.max(1, modalQty - 1);
      document.getElementById("modalQtyValue").value = modalQty;
      document.getElementById("modalQtyValue").textContent = modalQty;
    }
    if (event.target.id === "modalQtyPlus") {
      modalQty += 1;
      document.getElementById("modalQtyValue").value = modalQty;
      document.getElementById("modalQtyValue").textContent = modalQty;
    }
    if (event.target.id === "modalAddBtn" && activeModalProduct) {
      addToCart(activeModalProduct.id, modalQty);
      closeProductModal();
    }
  });

  document.querySelectorAll(".cart-open-btn").forEach(button => {
    button.addEventListener("click", openCartDrawer);
  });

  els.cartItems.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = button.dataset.id;
    const currentQty = cart[id] || 0;
    if (button.dataset.action === "plus") setCartQty(id, currentQty + 1);
    if (button.dataset.action === "minus") setCartQty(id, currentQty - 1);
    if (button.dataset.action === "remove") setCartQty(id, 0);
  });

  els.clearCartBtn.addEventListener("click", clearCart);
  els.closeCartBtn.addEventListener("click", closeCartDrawer);
  els.closeModalBtn.addEventListener("click", closeProductModal);
  els.overlay.addEventListener("click", closeAllSheets);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeAllSheets();
  });

  document.querySelectorAll(".bundle-btn").forEach(button => {
    button.addEventListener("click", () => highlightBundle(button.dataset.bundle.split(",")));
  });

  document.querySelectorAll(".faq-item button").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
      button.querySelector("span").textContent = isOpen ? "-" : "+";
    });
  });
}

function initStaticContent() {
  els.poDateText.textContent = CONFIG.poDate;
  els.footerWa.href = `https://wa.me/${CONFIG.whatsappNumber}`;
  els.footerWa.textContent = CONFIG.whatsappNumber;
}

function init() {
  initStaticContent();
  renderChips();
  renderProducts();
  updateCartUI();
  setupEvents();
}

document.addEventListener("DOMContentLoaded", init);
