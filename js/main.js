"use strict";

/* ============================================================
   APEX MOTOR — js/main.js
   Vanilla JavaScript (ES6+) — Tanpa library eksternal
   Stock Management: AUTO DECREMENT on add-to-cart, AUTO RESTORE on remove
   ============================================================ */

/* ------------------------------------------------------------
   1. KONSTANTA
   ------------------------------------------------------------ */
const STORAGE_KEYS = {
  PRODUCTS: "apexmotors_products_v1",
  CART: "apexmotors_cart_v1",
  ORDERS: "apexmotors_orders_v1",
};

const TOAST_DURATION = 2500;
const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2 MB

const ONGKIR = {
  "jne-reg": { label: "JNE Reguler (2-4 hari)", cost: 25000 },
  "jne-yes": { label: "JNE YES (1 hari)", cost: 55000 },
  sicepat: { label: "SiCepat BEST (2-3 hari)", cost: 20000 },
  pickup: { label: "Ambil di Showroom", cost: 0 },
};

const DEFAULT_PRODUCTS = [
  { id: "prd-001", name: "Velg Racing Forged 18 Inci", category: "Eksterior", price: 12500000, stock: 8, image: "" },
  { id: "prd-002", name: "Knalpot Full System Titanium", category: "Mesin", price: 8750000, stock: 5, image: "" },
  { id: "prd-003", name: "Oli Sintetik Full 5W-40 (4 Liter)", category: "Perawatan", price: 485000, stock: 42, image: "" },
  { id: "prd-004", name: "Coilover Suspension Adjustable", category: "Mesin", price: 15900000, stock: 4, image: "" },
  { id: "prd-005", name: "Head Unit Android 10 inci CarPlay", category: "Interior", price: 3250000, stock: 12, image: "" },
  { id: "prd-006", name: "Bodykit Widebody Carbon Fiber", category: "Eksterior", price: 22000000, stock: 3, image: "" },
  { id: "prd-007", name: "Audio System Premium 8 Speaker", category: "Interior", price: 6400000, stock: 7, image: "" },
  { id: "prd-008", name: "Filter Udara Sporty High Flow", category: "Perawatan", price: 650000, stock: 25, image: "" },
  { id: "prd-009", name: "Busi Iridium Racing (Set 4 pcs)", category: "Mesin", price: 890000, stock: 18, image: "" },
  { id: "prd-010", name: "Cover Jok Kulit Sintetis Premium", category: "Interior", price: 2100000, stock: 9, image: "" },
];

/* ------------------------------------------------------------
   2. UTILITAS FORMAT
   ------------------------------------------------------------ */
const rupiahFormatter = new Intl.NumberFormat("id-ID");

function formatRupiah(value) {
  return "Rp " + rupiahFormatter.format(Math.round(Number(value) || 0));
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

/* ------------------------------------------------------------
   3. UTILITAS GAMBAR PLACEHOLDER (SVG Data URI)
   ------------------------------------------------------------ */
function placeholderImage(name) {
  const label = String(name || "APEX")
    .trim()
    .slice(0, 2)
    .toUpperCase();
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">' +
    "<defs>" +
    '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#1e293b"/>' +
    '<stop offset="100%" stop-color="#0b0f19"/>' +
    "</linearGradient>" +
    "</defs>" +
    '<rect width="800" height="560" fill="url(#bg)"/>' +
    '<circle cx="400" cy="275" r="165" fill="none" stroke="#dc2626" stroke-width="3" opacity="0.42"/>' +
    '<circle cx="400" cy="275" r="118" fill="none" stroke="#f59e0b" stroke-width="2" opacity="0.35"/>' +
    '<text x="400" y="300" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" ' +
    'font-size="92" font-weight="bold" fill="#f8fafc" opacity="0.85">' +
    label +
    "</text>" +
    '<text x="400" y="352" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" ' +
    'font-size="24" letter-spacing="6" fill="#94a3b8">APEX MOTOR</text>' +
    "</svg>";
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function getProductImage(product) {
  const url = String(product.image || "").trim();
  if (!url) return placeholderImage(product.name);
  return url;
}

function attachImageFallback(imgElement, product) {
  imgElement.addEventListener("error", function handler() {
    imgElement.removeEventListener("error", handler);
    imgElement.src = placeholderImage(product.name);
  });
}

/* ------------------------------------------------------------
   4. FILE READER — UPLOAD GAMBAR KE BASE64
   ------------------------------------------------------------ */
function readFileAsDataURL(file) {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onload = function () {
      resolve(String(reader.result || ""));
    };
    reader.onerror = function () {
      reject(new Error("Gagal membaca file gambar."));
    };
    reader.readAsDataURL(file);
  });
}

/* ------------------------------------------------------------
   5. STORAGE HELPERS
   ------------------------------------------------------------ */
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallback : parsed;
  } catch (error) {
    console.warn("[APEX MOTOR] Gagal membaca storage:", key, error);
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("[APEX MOTOR] Gagal menyimpan storage:", key, error);
  }
}

function getProducts() {
  const data = readJSON(STORAGE_KEYS.PRODUCTS, []);
  return Array.isArray(data) ? data : [];
}

function saveProducts(list) {
  writeJSON(STORAGE_KEYS.PRODUCTS, list);
}

function getCart() {
  const data = readJSON(STORAGE_KEYS.CART, []);
  return Array.isArray(data) ? data : [];
}

function saveCart(cart) {
  writeJSON(STORAGE_KEYS.CART, cart);
}

function getOrders() {
  const data = readJSON(STORAGE_KEYS.ORDERS, []);
  return Array.isArray(data) ? data : [];
}

function saveOrders(list) {
  writeJSON(STORAGE_KEYS.ORDERS, list);
}

/* ------------------------------------------------------------
   6. INISIALISASI DATA DUMMY
   ------------------------------------------------------------ */
function initStorage() {
  const products = getProducts();
  if (products.length === 0) {
    saveProducts(
      DEFAULT_PRODUCTS.map(function (item) {
        return Object.assign({}, item);
      }),
    );
  }

  const cart = readJSON(STORAGE_KEYS.CART, null);
  if (!Array.isArray(cart)) {
    writeJSON(STORAGE_KEYS.CART, []);
  }

  const orders = readJSON(STORAGE_KEYS.ORDERS, null);
  if (!Array.isArray(orders)) {
    writeJSON(STORAGE_KEYS.ORDERS, []);
  }
}

/* ------------------------------------------------------------
   6b. REFRESH TAMPILAN PRODUK SETELAH STOK BERUBAH
   ------------------------------------------------------------ */
function refreshStockDisplays() {
  const page = document.body.dataset.page || "";
  if (page === "home") {
    renderFeatured();
  } else if (page === "katalog") {
    renderKatalog();
  }
}

/* ------------------------------------------------------------
   7. KERANJANG — KALKULASI, BADGE & MANAJEMEN STOK OTOMATIS
   ------------------------------------------------------------ */
function getCartCount() {
  return getCart().reduce(function (total, item) {
    return total + (Number(item.qty) || 0);
  }, 0);
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (badge) {
    badge.textContent = String(getCartCount());
  }
}

function getCartDetails() {
  const products = getProducts();
  const cart = getCart();
  const details = [];

  cart.forEach(function (item) {
    const product = products.find(function (p) {
      return p.id === item.id;
    });
    if (!product) return;

    const qty = Math.max(1, Number(item.qty) || 1);

    details.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: Number(product.price) || 0,
      stock: Number(product.stock) || 0,
      image: product.image,
      qty: qty,
      subtotal: (Number(product.price) || 0) * qty,
    });
  });

  return details;
}

/* ------------------------------------------------------------
   7a. TAMBAH KE KERANJANG — STOK BERKURANG OTOMATIS
   ------------------------------------------------------------ */
function addToCart(id) {
  const products = getProducts();
  const product = products.find(function (p) {
    return p.id === id;
  });

  if (!product) {
    toast("Produk tidak ditemukan", "error");
    return;
  }

  /* Cek stok tersedia SEBELUM dikurangi */
  if (Number(product.stock) <= 0) {
    toast("Stok produk sudah habis!", "error");
    return;
  }

  /* Kurangi stok produk sebesar 1 di localStorage */
  product.stock = Number(product.stock) - 1;
  saveProducts(products);

  /* Tambahkan / increment item di keranjang */
  const cart = getCart();
  const existing = cart.find(function (item) {
    return item.id === id;
  });

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: id, qty: 1 });
  }

  saveCart(cart);
  updateCartBadge();

  /* Update tampilan kartu produk agar stok & tombol langsung berubah */
  refreshStockDisplays();

  toast('"' + product.name + '" berhasil ditambahkan ke keranjang!', "success");
}

/* ------------------------------------------------------------
   7b. UBAH JUMLAH (+ / -) DENGAN SINKRONISASI STOK
   ------------------------------------------------------------ */
function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(function (i) {
    return i.id === id;
  });
  if (!item) return;

  const products = getProducts();
  const product = products.find(function (p) {
    return p.id === id;
  });
  if (!product) return;

  const productName = product.name;
  const nextQty = item.qty + delta;

  /* Jika qty turun ke 0 → hapus item & kembalikan SEMUA qty ke stok */
  if (nextQty <= 0) {
    product.stock = Number(product.stock) + Number(item.qty);
    saveProducts(products);

    const newCart = cart.filter(function (i) {
      return i.id !== id;
    });
    saveCart(newCart);

    renderCart();
    updateCartBadge();
    toast('"' + productName + '" dihapus dari keranjang', "delete");
    return;
  }

  if (delta > 0) {
    /* Klik + : cek stok tersedia, jika 0 tampilkan error dan cegah */
    if (Number(product.stock) <= 0) {
      toast("Stok produk sudah habis!", "error");
      return;
    }
    product.stock = Number(product.stock) - 1;
    item.qty = nextQty;
  } else {
    /* Klik - : kembalikan 1 stok ke produk */
    product.stock = Number(product.stock) + 1;
    item.qty = nextQty;
  }

  saveProducts(products);
  saveCart(cart);

  renderCart();
  updateCartBadge();
}

/* ------------------------------------------------------------
   7c. HAPUS ITEM DARI KERANJANG — KEMBALIKAN STOK + MODAL KONFIRMASI
   ------------------------------------------------------------ */
function removeFromCart(id) {
  const products = getProducts();
  const product = products.find(function (p) {
    return p.id === id;
  });

  const itemName = product ? product.name : "item ini";

  showConfirmModal(
    {
      title: "Hapus Item dari Keranjang?",
      message: 'Produk "' + itemName + '" akan dihapus dari keranjang belanja Anda dan stoknya dikembalikan ke katalog.',
      confirmText: "Ya, Hapus",
    },
    function () {
      /* Re-fetch data terbaru agar tetap konsisten */
      const currentProducts = getProducts();
      const currentProduct = currentProducts.find(function (p) {
        return p.id === id;
      });
      const cart = getCart();
      const cartItem = cart.find(function (i) {
        return i.id === id;
      });

      /* Kembalikan seluruh qty item ke stok produk */
      if (currentProduct && cartItem) {
        currentProduct.stock = Number(currentProduct.stock) + Number(cartItem.qty);
        saveProducts(currentProducts);
      }

      const newCart = cart.filter(function (i) {
        return i.id !== id;
      });
      saveCart(newCart);

      renderCart();
      updateCartBadge();

      toast('"' + itemName + '" berhasil dihapus dari keranjang!', "delete");
    },
  );
}

/* ------------------------------------------------------------
   8. TOAST NOTIFIKASI — TENGAH ATAS, AUTO HIDE 2.5 DETIK
   ------------------------------------------------------------ */
const TOAST_ICONS = {
  success: "✅",
  error: "⚠️",
  delete: "🗑️",
  danger: "🗑️",
  info: "ℹ️",
};

function ensureToastContainer() {
  let container = document.getElementById("toastContainer");

  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    container.setAttribute("aria-live", "polite");
    container.setAttribute("aria-atomic", "false");
    document.body.appendChild(container);
  }

  return container;
}

function toast(message, type) {
  const normalizedType = String(type || "info").toLowerCase();
  const icon = TOAST_ICONS[normalizedType] || TOAST_ICONS.info;
  const cssType = normalizedType === "delete" ? "delete" : normalizedType;

  const container = ensureToastContainer();
  const el = document.createElement("div");

  el.className = "toast toast-" + cssType;
  el.setAttribute("role", "status");

  const iconEl = document.createElement("span");
  iconEl.className = "toast-icon";
  iconEl.setAttribute("aria-hidden", "true");
  iconEl.textContent = icon;

  const msgEl = document.createElement("span");
  msgEl.className = "toast-message";
  msgEl.textContent = message;

  el.appendChild(iconEl);
  el.appendChild(msgEl);
  container.appendChild(el);

  window.setTimeout(function () {
    el.classList.add("toast-hide");
    window.setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 320);
  }, TOAST_DURATION);
}

/* ------------------------------------------------------------
   8b. CUSTOM CONFIRM MODAL — PENGGANTI window.confirm()
   ------------------------------------------------------------ */
function ensureConfirmModal() {
  let overlay = document.getElementById("confirmOverlay");
  if (overlay) return overlay;

  overlay = document.createElement("div");
  overlay.id = "confirmOverlay";
  overlay.className = "confirm-overlay";
  overlay.setAttribute("hidden", "");

  const modal = document.createElement("div");
  modal.className = "confirm-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "confirmTitle");

  const iconWrap = document.createElement("div");
  iconWrap.className = "confirm-icon";
  const iconSpan = document.createElement("span");
  iconSpan.setAttribute("aria-hidden", "true");
  iconSpan.textContent = "🗑️";
  iconWrap.appendChild(iconSpan);

  const title = document.createElement("h3");
  title.className = "confirm-title";
  title.id = "confirmTitle";
  title.textContent = "Hapus Item Ini?";

  const message = document.createElement("p");
  message.className = "confirm-message";
  message.id = "confirmMessage";
  message.textContent = "";

  const actions = document.createElement("div");
  actions.className = "confirm-actions";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.className = "btn btn-outline confirm-cancel";
  cancelBtn.id = "confirmCancelBtn";
  cancelBtn.textContent = "Batal";

  const confirmBtn = document.createElement("button");
  confirmBtn.type = "button";
  confirmBtn.className = "btn btn-danger confirm-delete";
  confirmBtn.id = "confirmDeleteBtn";
  confirmBtn.textContent = "Ya, Hapus";

  actions.appendChild(cancelBtn);
  actions.appendChild(confirmBtn);

  modal.appendChild(iconWrap);
  modal.appendChild(title);
  modal.appendChild(message);
  modal.appendChild(actions);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  return overlay;
}

function showConfirmModal(options, onConfirm) {
  const opts = options || {};
  const overlay = ensureConfirmModal();
  const titleEl = overlay.querySelector("#confirmTitle");
  const msgEl = overlay.querySelector("#confirmMessage");
  const cancelBtn = overlay.querySelector("#confirmCancelBtn");
  const confirmBtn = overlay.querySelector("#confirmDeleteBtn");
  const iconSpan = overlay.querySelector(".confirm-icon span");

  titleEl.textContent = opts.title || "Hapus Item Ini?";
  msgEl.textContent = opts.message || "";
  confirmBtn.textContent = opts.confirmText || "Ya, Hapus";
  cancelBtn.textContent = opts.cancelText || "Batal";
  if (iconSpan) iconSpan.textContent = opts.icon || "🗑️";

  let lastFocused = document.activeElement;
  let closed = false;

  function cleanup() {
    if (closed) return;
    closed = true;

    overlay.classList.remove("is-visible");
    document.removeEventListener("keydown", onKeydown);

    window.setTimeout(function () {
      overlay.setAttribute("hidden", "");
    }, 260);

    if (lastFocused && typeof lastFocused.focus === "function") {
      try {
        lastFocused.focus();
      } catch (e) {
        /* noop */
      }
    }
  }

  function onCancel() {
    cleanup();
  }

  function onConfirmClick() {
    cleanup();
    if (typeof onConfirm === "function") {
      window.setTimeout(function () {
        onConfirm();
      }, 120);
    }
  }

  function onOverlayClick(event) {
    if (event.target === overlay) {
      cleanup();
    }
  }

  function onKeydown(event) {
    if (event.key === "Escape") {
      cleanup();
    } else if (event.key === "Enter") {
      event.preventDefault();
      onConfirmClick();
    }
  }

  cancelBtn.onclick = onCancel;
  confirmBtn.onclick = onConfirmClick;
  overlay.onclick = onOverlayClick;
  document.addEventListener("keydown", onKeydown);

  overlay.removeAttribute("hidden");
  void overlay.offsetWidth;
  overlay.classList.add("is-visible");

  window.setTimeout(function () {
    try {
      confirmBtn.focus();
    } catch (e) {
      /* noop */
    }
  }, 60);
}

/* ------------------------------------------------------------
   9. NAVBAR — HAMBURGER MENU
   ------------------------------------------------------------ */
function initNavbar() {
  const button = document.getElementById("hamburger");
  const menu = document.getElementById("navMenu");
  if (!button || !menu) return;

  button.addEventListener("click", function (event) {
    event.stopPropagation();
    const isOpen = menu.classList.toggle("open");
    button.classList.toggle("is-active", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("open");
      button.classList.remove("is-active");
      button.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", function (event) {
    if (!menu.contains(event.target) && !button.contains(event.target)) {
      menu.classList.remove("open");
      button.classList.remove("is-active");
      button.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
      menu.classList.remove("open");
      button.classList.remove("is-active");
      button.setAttribute("aria-expanded", "false");
    }
  });
}

/* ------------------------------------------------------------
   10. AKORDEON (TRAINING & FAQ)
   ------------------------------------------------------------ */
function initAccordions() {
  document.querySelectorAll(".accordion-header").forEach(function (header) {
    header.addEventListener("click", function () {
      const item = header.closest(".accordion-item");
      if (!item) return;

      const parent = item.parentElement;
      const willOpen = !item.classList.contains("open");

      if (parent) {
        parent.querySelectorAll(".accordion-item.open").forEach(function (other) {
          if (other !== item) {
            other.classList.remove("open");
            const otherHeader = other.querySelector(".accordion-header");
            if (otherHeader) otherHeader.setAttribute("aria-expanded", "false");
          }
        });
      }

      item.classList.toggle("open", willOpen);
      header.setAttribute("aria-expanded", String(willOpen));
    });
  });
}

/* ------------------------------------------------------------
   11. RENDER KARTU PRODUK
   ------------------------------------------------------------ */
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.id = product.id;

  const media = document.createElement("div");
  media.className = "product-media";

  const img = document.createElement("img");
  img.src = getProductImage(product);
  img.alt = product.name;
  img.loading = "lazy";
  attachImageFallback(img, product);
  media.appendChild(img);

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = product.category;
  media.appendChild(badge);

  const body = document.createElement("div");
  body.className = "product-body";

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.name;

  const stock = document.createElement("p");
  stock.className = "product-stock";

  if (Number(product.stock) > 0) {
    stock.textContent = "Stok tersedia: " + product.stock + " unit";
  } else {
    stock.textContent = "Stok habis";
    stock.classList.add("out");
  }

  const footer = document.createElement("div");
  footer.className = "product-footer";

  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = formatRupiah(product.price);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-primary btn-sm";
  button.dataset.action = "add-to-cart";
  button.dataset.id = product.id;

  if (Number(product.stock) > 0) {
    button.textContent = "Tambah ke Keranjang";
  } else {
    button.textContent = "Stok Habis";
    button.disabled = true;
  }

  footer.appendChild(price);
  footer.appendChild(button);

  body.appendChild(name);
  body.appendChild(stock);
  body.appendChild(footer);

  card.appendChild(media);
  card.appendChild(body);

  return card;
}

function renderFeatured() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;

  const products = getProducts().slice(0, 4);
  grid.innerHTML = "";

  if (products.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = '<span class="empty-icon">📦</span>' + "<h3>Belum ada produk</h3>" + "<p>Tambahkan produk melalui halaman Dashboard Toko.</p>";
    grid.appendChild(empty);
    return;
  }

  products.forEach(function (product) {
    grid.appendChild(createProductCard(product));
  });
}

/* ------------------------------------------------------------
   12. KATALOG — SEARCH, FILTER, SORT
   ------------------------------------------------------------ */
const katalogState = {
  search: "",
  category: "Semua",
  sort: "default",
};

function initKatalog() {
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const chips = document.querySelectorAll(".chip[data-category]");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      katalogState.search = searchInput.value;
      renderKatalog();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", function () {
      katalogState.sort = sortSelect.value;
      renderKatalog();
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) {
        c.classList.remove("active");
      });

      chip.classList.add("active");
      katalogState.category = chip.dataset.category;
      renderKatalog();
    });
  });

  renderKatalog();
}

function renderKatalog() {
  const grid = document.getElementById("katalogGrid");
  const countEl = document.getElementById("resultCount");
  const emptyEl = document.getElementById("katalogEmpty");
  if (!grid) return;

  let products = getProducts();

  const keyword = katalogState.search.trim().toLowerCase();

  if (keyword) {
    products = products.filter(function (product) {
      return product.name.toLowerCase().indexOf(keyword) !== -1 || String(product.category).toLowerCase().indexOf(keyword) !== -1;
    });
  }

  if (katalogState.category !== "Semua") {
    products = products.filter(function (product) {
      return product.category === katalogState.category;
    });
  }

  if (katalogState.sort === "asc") {
    products.sort(function (a, b) {
      return Number(a.price) - Number(b.price);
    });
  } else if (katalogState.sort === "desc") {
    products.sort(function (a, b) {
      return Number(b.price) - Number(a.price);
    });
  }

  grid.innerHTML = "";

  if (products.length === 0) {
    if (emptyEl) emptyEl.hidden = false;
    if (countEl) countEl.textContent = "Tidak ada produk yang cocok dengan pencarian Anda.";
    return;
  }

  if (emptyEl) emptyEl.hidden = true;
  if (countEl) countEl.textContent = "Menampilkan " + products.length + " produk";

  products.forEach(function (product) {
    grid.appendChild(createProductCard(product));
  });
}

/* ------------------------------------------------------------
   13. HALAMAN KERANJANG
   ------------------------------------------------------------ */
let currentCourier = "jne-reg";

function createCartRow(item) {
  const row = document.createElement("tr");

  const cellProduct = document.createElement("td");
  const productWrap = document.createElement("div");
  productWrap.className = "cart-product";

  const img = document.createElement("img");
  img.className = "cart-thumb";
  img.src = getProductImage(item);
  img.alt = item.name;
  attachImageFallback(img, item);

  const info = document.createElement("div");

  const nameEl = document.createElement("p");
  nameEl.className = "cart-name";
  nameEl.textContent = item.name;

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = item.category;

  info.appendChild(nameEl);
  info.appendChild(badge);

  productWrap.appendChild(img);
  productWrap.appendChild(info);
  cellProduct.appendChild(productWrap);

  const cellPrice = document.createElement("td");
  cellPrice.textContent = formatRupiah(item.price);

  const cellQty = document.createElement("td");
  const qtyControl = document.createElement("div");
  qtyControl.className = "qty-control";

  const decBtn = document.createElement("button");
  decBtn.type = "button";
  decBtn.className = "qty-btn";
  decBtn.dataset.action = "cart-dec";
  decBtn.dataset.id = item.id;
  decBtn.textContent = "−";
  decBtn.setAttribute("aria-label", "Kurangi jumlah");

  const qtyValue = document.createElement("span");
  qtyValue.className = "qty-value";
  qtyValue.textContent = String(item.qty);

  const incBtn = document.createElement("button");
  incBtn.type = "button";
  incBtn.className = "qty-btn";
  incBtn.dataset.action = "cart-inc";
  incBtn.dataset.id = item.id;
  incBtn.textContent = "+";
  incBtn.setAttribute("aria-label", "Tambah jumlah");

  qtyControl.appendChild(decBtn);
  qtyControl.appendChild(qtyValue);
  qtyControl.appendChild(incBtn);
  cellQty.appendChild(qtyControl);

  const cellSubtotal = document.createElement("td");
  cellSubtotal.textContent = formatRupiah(item.subtotal);

  const cellAction = document.createElement("td");
  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "btn-remove";
  removeBtn.dataset.action = "cart-remove";
  removeBtn.dataset.id = item.id;
  removeBtn.textContent = "Hapus";
  cellAction.appendChild(removeBtn);

  row.appendChild(cellProduct);
  row.appendChild(cellPrice);
  row.appendChild(cellQty);
  row.appendChild(cellSubtotal);
  row.appendChild(cellAction);

  return row;
}

function calculateTotals(details) {
  const subtotal = details.reduce(function (sum, item) {
    return sum + item.subtotal;
  }, 0);

  const courierData = ONGKIR[currentCourier] || ONGKIR["jne-reg"];
  const shipping = details.length > 0 ? courierData.cost : 0;

  return {
    subtotal: subtotal,
    shipping: shipping,
    total: subtotal + shipping,
  };
}

function renderCartSummary(details) {
  const totals = calculateTotals(details);
  const totalQty = details.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);

  setText("summaryItems", totalQty + " item");
  setText("summarySubtotal", formatRupiah(totals.subtotal));
  setText("summaryShipping", totals.shipping === 0 ? "Gratis" : formatRupiah(totals.shipping));
  setText("summaryTotal", formatRupiah(totals.total));

  return totals;
}

function renderCart() {
  const tbody = document.getElementById("cartBody");
  const tableWrap = document.getElementById("cartTableWrap");
  const emptyState = document.getElementById("cartEmpty");
  const placeBtn = document.getElementById("placeOrderBtn");

  const details = getCartDetails();

  if (tbody) {
    tbody.innerHTML = "";
    details.forEach(function (item) {
      tbody.appendChild(createCartRow(item));
    });
  }

  if (details.length === 0) {
    if (tableWrap) tableWrap.hidden = true;
    if (emptyState) emptyState.hidden = false;
    if (placeBtn) placeBtn.disabled = true;
  } else {
    if (tableWrap) tableWrap.hidden = false;
    if (emptyState) emptyState.hidden = true;
    if (placeBtn) placeBtn.disabled = false;
  }

  renderCartSummary(details);
  updateCartBadge();
}

function initKeranjang() {
  const courierSelect = document.getElementById("custCourier");

  if (courierSelect) {
    currentCourier = courierSelect.value;

    courierSelect.addEventListener("change", function () {
      currentCourier = courierSelect.value;
      renderCart();
    });
  }

  const form = document.getElementById("checkoutForm");

  if (form) {
    form.addEventListener("submit", handleCheckout);
  }

  renderCart();
}

function handleCheckout(event) {
  event.preventDefault();

  const details = getCartDetails();
  const errorEl = document.getElementById("checkoutError");

  if (details.length === 0) {
    toast("Keranjang Anda masih kosong", "error");
    return;
  }

  const nameInput = document.getElementById("custName");
  const phoneInput = document.getElementById("custPhone");
  const addressInput = document.getElementById("custAddress");
  const courierInput = document.getElementById("custCourier");

  const errors = [];

  if (!nameInput || nameInput.value.trim().length < 3) {
    errors.push("Nama penerima minimal 3 karakter.");
  }

  const phoneValue = phoneInput ? phoneInput.value.trim() : "";

  if (!/^[0-9+\-\s]{9,16}$/.test(phoneValue)) {
    errors.push("Nomor WhatsApp tidak valid (9-16 digit angka).");
  }

  if (!addressInput || addressInput.value.trim().length < 10) {
    errors.push("Alamat lengkap minimal 10 karakter.");
  }

  if (errors.length > 0) {
    if (errorEl) {
      errorEl.textContent = errors.join(" ");
      errorEl.hidden = false;
    }

    toast("Mohon lengkapi data pengiriman dengan benar", "error");
    return;
  }

  if (errorEl) {
    errorEl.hidden = true;
    errorEl.textContent = "";
  }

  currentCourier = courierInput ? courierInput.value : "jne-reg";

  const totals = calculateTotals(details);
  const courierData = ONGKIR[currentCourier] || ONGKIR["jne-reg"];

  const order = {
    id: "ORD-" + Date.now().toString(36).toUpperCase(),
    date: new Date().toISOString(),
    customer: {
      name: nameInput.value.trim(),
      phone: phoneValue,
      address: addressInput.value.trim(),
    },
    courier: courierData.label,
    items: details.map(function (item) {
      return {
        id: item.id,
        name: item.name,
        price: item.price,
        qty: item.qty,
        subtotal: item.subtotal,
      };
    }),
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    total: totals.total,
  };

  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);

  saveCart([]);
  updateCartBadge();

  const form = event.target;

  if (form) form.reset();

  currentCourier = "jne-reg";

  renderCart();
  renderOrderConfirmation(order);

  toast("Pesanan berhasil dibuat! Admin akan menghubungi Anda via WhatsApp.", "success");
}

function renderOrderConfirmation(order) {
  const section = document.getElementById("orderConfirmation");
  const detail = document.getElementById("confirmationDetail");
  if (!section || !detail) return;

  const itemCount = order.items.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);

  detail.innerHTML = "";

  const grid = document.createElement("div");
  grid.className = "confirmation-grid";

  const entries = [
    { label: "Nomor Pesanan", value: order.id },
    { label: "Nama Penerima", value: order.customer.name },
    { label: "WhatsApp", value: order.customer.phone },
    { label: "Kurir", value: order.courier },
    { label: "Jumlah Item", value: itemCount + " item" },
    { label: "Total Bayar", value: formatRupiah(order.total) },
  ];

  entries.forEach(function (entry) {
    const box = document.createElement("div");
    box.className = "confirmation-item";

    const label = document.createElement("span");
    label.textContent = entry.label;

    const value = document.createElement("strong");
    value.textContent = entry.value;

    box.appendChild(label);
    box.appendChild(value);
    grid.appendChild(box);
  });

  detail.appendChild(grid);

  const addressBox = document.createElement("div");
  addressBox.className = "confirmation-item";
  addressBox.style.marginTop = "16px";

  const addressLabel = document.createElement("span");
  addressLabel.textContent = "Alamat Pengiriman";

  const addressValue = document.createElement("strong");
  addressValue.textContent = order.customer.address;

  addressBox.appendChild(addressLabel);
  addressBox.appendChild(addressValue);
  detail.appendChild(addressBox);

  section.hidden = false;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ------------------------------------------------------------
   14. DASHBOARD
   ------------------------------------------------------------ */
function initDashboard() {
  renderStats();
  renderProductTable();

  const form = document.getElementById("productForm");

  if (form) {
    form.addEventListener("submit", handleAddProduct);
  }
}

function renderStats() {
  const products = getProducts();
  const orders = getOrders();

  const totalInventory = products.reduce(function (sum, product) {
    return sum + (Number(product.price) || 0) * (Number(product.stock) || 0);
  }, 0);

  setText("statProducts", String(products.length));
  setText("statInventory", formatRupiah(totalInventory));
  setText("statOrders", String(orders.length));
}

function createProductRow(product) {
  const row = document.createElement("tr");

  const cellProduct = document.createElement("td");
  const wrap = document.createElement("div");
  wrap.className = "table-product";

  const img = document.createElement("img");
  img.className = "product-thumb-sm";
  img.src = getProductImage(product);
  img.alt = product.name;
  attachImageFallback(img, product);

  const nameEl = document.createElement("span");
  nameEl.className = "table-product-name";
  nameEl.textContent = product.name;

  wrap.appendChild(img);
  wrap.appendChild(nameEl);
  cellProduct.appendChild(wrap);

  const cellCategory = document.createElement("td");
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = product.category;
  cellCategory.appendChild(badge);

  const cellPrice = document.createElement("td");
  cellPrice.textContent = formatRupiah(product.price);

  const cellStock = document.createElement("td");
  cellStock.textContent = String(product.stock);

  const cellAction = document.createElement("td");
  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-remove";
  deleteBtn.dataset.action = "delete-product";
  deleteBtn.dataset.id = product.id;
  deleteBtn.textContent = "Hapus";
  cellAction.appendChild(deleteBtn);

  row.appendChild(cellProduct);
  row.appendChild(cellCategory);
  row.appendChild(cellPrice);
  row.appendChild(cellStock);
  row.appendChild(cellAction);

  return row;
}

function renderProductTable() {
  const tbody = document.getElementById("productTableBody");
  const emptyEl = document.getElementById("productTableEmpty");
  if (!tbody) return;

  const products = getProducts();
  tbody.innerHTML = "";

  if (products.length === 0) {
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;

  products.forEach(function (product) {
    tbody.appendChild(createProductRow(product));
  });
}

function showProductFormError(message) {
  const errorEl = document.getElementById("productError");

  if (errorEl) {
    errorEl.textContent = message;
    errorEl.hidden = !message;
  }
}

async function handleAddProduct(event) {
  event.preventDefault();

  const form = event.target;

  const nameEl = document.getElementById("productName");
  const categoryEl = document.getElementById("productCategory");
  const priceEl = document.getElementById("productPrice");
  const stockEl = document.getElementById("productStock");
  const imageEl = document.getElementById("productImage");

  const name = nameEl ? nameEl.value.trim() : "";
  const category = categoryEl ? categoryEl.value : "";
  const price = priceEl ? Number(priceEl.value) : NaN;
  const stock = stockEl ? Number(stockEl.value) : NaN;

  const errors = [];

  if (name.length < 3) errors.push("Nama produk minimal 3 karakter.");
  if (!category) errors.push("Kategori wajib dipilih.");
  if (!Number.isFinite(price) || price <= 0) errors.push("Harga harus lebih dari 0.");
  if (!Number.isFinite(stock) || stock < 0) errors.push("Stok tidak boleh negatif.");

  if (errors.length > 0) {
    showProductFormError(errors.join(" "));
    toast("Data produk belum lengkap", "error");
    return;
  }

  let image = "";
  const file = imageEl && imageEl.files && imageEl.files[0] ? imageEl.files[0] : null;

  if (file) {
    if (!file.type || !file.type.startsWith("image/")) {
      showProductFormError("File yang dipilih harus berupa gambar (JPG, PNG, WEBP).");
      toast("Format file gambar tidak valid", "error");
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      showProductFormError("Ukuran gambar maksimal 2 MB.");
      toast("Ukuran gambar terlalu besar (maksimal 2 MB)", "error");
      return;
    }

    try {
      image = await readFileAsDataURL(file);
    } catch (error) {
      showProductFormError("Gagal membaca file gambar. Silakan coba lagi.");
      toast("Gagal membaca file gambar", "error");
      return;
    }
  }

  showProductFormError("");

  const products = getProducts();

  const newProduct = {
    id: "prd-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1000),
    name: name,
    category: category,
    price: Math.round(price),
    stock: Math.round(stock),
    image: image,
  };

  products.unshift(newProduct);
  saveProducts(products);

  renderProductTable();
  renderStats();

  if (form) form.reset();

  toast('Produk "' + name + '" berhasil ditambahkan ke katalog!', "success");
}

function deleteProduct(id) {
  const products = getProducts();
  const target = products.find(function (p) {
    return p.id === id;
  });

  if (!target) return;

  showConfirmModal(
    {
      title: "Hapus Produk dari Katalog?",
      message: 'Produk "' + target.name + '" akan dihapus permanen dari katalog toko dan keranjang pelanggan. Tindakan ini tidak dapat dibatalkan.',
      confirmText: "Ya, Hapus",
    },
    function () {
      saveProducts(
        products.filter(function (p) {
          return p.id !== id;
        }),
      );

      const cart = getCart().filter(function (item) {
        return item.id !== id;
      });

      saveCart(cart);

      renderProductTable();
      renderStats();
      updateCartBadge();

      toast('Produk "' + target.name + '" berhasil dihapus dari daftar!', "delete");
    },
  );
}

/* ------------------------------------------------------------
   15. HALAMAN KONTAK
   ------------------------------------------------------------ */
function initKontak() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameEl = document.getElementById("contactName");
    const emailEl = document.getElementById("contactEmail");
    const subjectEl = document.getElementById("contactSubject");
    const messageEl = document.getElementById("contactMessage");
    const errorEl = document.getElementById("contactError");

    const name = nameEl ? nameEl.value.trim() : "";
    const email = emailEl ? emailEl.value.trim() : "";
    const subject = subjectEl ? subjectEl.value.trim() : "";
    const message = messageEl ? messageEl.value.trim() : "";

    const errors = [];

    if (name.length < 3) errors.push("Nama minimal 3 karakter.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Format email tidak valid.");
    if (subject.length < 3) errors.push("Subjek minimal 3 karakter.");
    if (message.length < 10) errors.push("Pesan minimal 10 karakter.");

    if (errors.length > 0) {
      if (errorEl) {
        errorEl.textContent = errors.join(" ");
        errorEl.hidden = false;
      }

      toast("Mohon periksa kembali data yang Anda isi", "error");
      return;
    }

    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = "";
    }

    form.reset();
    toast("Pesan Anda berhasil terkirim. Tim kami akan merespons dalam 1x24 jam.", "success");
  });
}

/* ------------------------------------------------------------
   16. EVENT DELEGATION GLOBAL (add to cart, qty, hapus)
   ------------------------------------------------------------ */
function bindGlobalActions() {
  document.addEventListener("click", function (event) {
    const actionEl = event.target.closest("[data-action]");
    if (!actionEl) return;

    const action = actionEl.dataset.action;
    const id = actionEl.dataset.id;

    if (!id) return;

    switch (action) {
      case "add-to-cart":
        addToCart(id);
        break;
      case "cart-inc":
        changeQty(id, 1);
        break;
      case "cart-dec":
        changeQty(id, -1);
        break;
      case "cart-remove":
        removeFromCart(id);
        break;
      case "delete-product":
        deleteProduct(id);
        break;
      default:
        break;
    }
  });
}

/* ------------------------------------------------------------
   17. BOOTSTRAP APLIKASI
   ------------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", function () {
  initStorage();
  updateCartBadge();
  initNavbar();
  initAccordions();
  bindGlobalActions();
  ensureConfirmModal();

  const page = document.body.dataset.page || "";

  switch (page) {
    case "home":
      renderFeatured();
      break;
    case "katalog":
      initKatalog();
      break;
    case "keranjang":
      initKeranjang();
      break;
    case "dashboard":
      initDashboard();
      break;
    case "kontak":
      initKontak();
      break;
    default:
      break;
  }
});
