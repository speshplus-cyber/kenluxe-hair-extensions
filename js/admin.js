// KenLuxe Hair Extensions — Admin Portal Engine

(function () {
  const SESSION_KEY = "kenluxe_admin_session_v1";
  const CRED_KEY = "kenluxe_admin_creds_v1";
  const DEFAULT_CREDS = { email: "admin@kenluxehair.com", password: "KenLuxe2026!" };

  const STUDIO_GALLERY = [
    "assets/images/kenluxe-crown-banner.jpg",
    "assets/images/boutique-long-straight-wigs.jpg",
    "assets/images/straight-color-chart-24.jpg",
    "assets/images/bob-400-5x5-colors.jpg",
    "assets/images/bundles-3sets-chart.jpg",
    "assets/images/bundles-8textures.jpg",
    "assets/images/straight-8shades.jpg",
    "assets/images/raw-bundle-warehouse-1.jpg",
    "assets/images/raw-bundle-ruler-26.jpg",
    "assets/images/crochet-master.jpg",
    "assets/images/crochet-bw.jpg",
    "assets/images/crochet-dw.jpg",
    "assets/images/crochet-ww.jpg",
    "assets/images/crochet-st.jpg",
    "assets/images/crochet-yk.jpg",
    "assets/images/crochet-ks.jpg",
    "assets/images/crochet-lw.jpg",
    "assets/images/crochet-dc.jpg",
    "assets/images/crochet-nw.jpg",
    "assets/images/crochet-pc.jpg",
    "assets/images/prod-bodywave-hero.jpg",
    "assets/images/prod-cambodian-straight.jpg",
    "assets/images/prod-deepwave.jpg",
    "assets/images/prod-deepwave-wig.jpg",
    "assets/images/prod-frontal-13x4.jpg",
    "assets/images/prod-closure-5x5.jpg",
    "assets/images/prod-kinky-curly.jpg",
    "assets/images/prod-tapeins.jpg",
    "assets/images/col-waterwave.jpg",
    "assets/images/shop-boutique-2.jpg",
    "assets/images/shop-boutique-1.jpg",
    "assets/images/shop-boutique-3.jpg",
    "assets/images/social-5.jpg"
  ];

  let activeTab = "overview";
  let chartRange = "7d";

  function getCreds() {
    try {
      const raw = localStorage.getItem(CRED_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_CREDS;
    } catch {
      return DEFAULT_CREDS;
    }
  }

  function isLoggedIn() {
    return sessionStorage.getItem(SESSION_KEY) === "1" || localStorage.getItem(SESSION_KEY) === "1";
  }

  function getProducts() {
    return window.KENLUXE_PRODUCTS || [];
  }

  function saveProducts(list) {
    window.KENLUXE_PRODUCTS = list;
    localStorage.setItem("kenluxe_admin_products_v1", JSON.stringify(list));
    updateNavBadges();
  }

  function getOrders() {
    try {
      return JSON.parse(localStorage.getItem("kenluxe_orders_v1") || "[]");
    } catch {
      return [];
    }
  }

  function saveOrders(list) {
    localStorage.setItem("kenluxe_orders_v1", JSON.stringify(list));
    updateNavBadges();
  }

  function getInquiries() {
    try {
      return JSON.parse(localStorage.getItem("kenluxe_inquiries_v1") || "[]");
    } catch {
      return [];
    }
  }

  function getSubscribers() {
    try {
      return JSON.parse(localStorage.getItem("kenluxe_subscribers_v1") || "[]");
    } catch {
      return [];
    }
  }

  function updateNavBadges() {
    const p = document.getElementById("nav-prod-count");
    const o = document.getElementById("nav-order-count");
    if (p) p.textContent = getProducts().length;
    if (o) o.textContent = getOrders().length;
  }

  // --- Boot ---
  document.addEventListener("DOMContentLoaded", () => {
    bindForms();
    renderGalleryPicker();

    if (isLoggedIn()) {
      showDashboard();
    } else {
      showLogin();
    }
  });

  function showLogin() {
    document.getElementById("admin-login-screen").classList.remove("hidden");
    document.getElementById("admin-dashboard").classList.add("hidden");
  }

  function showDashboard() {
    document.getElementById("admin-login-screen").classList.add("hidden");
    document.getElementById("admin-dashboard").classList.remove("hidden");
    updateNavBadges();
    hydrateWebsiteEditorForm();
    switchTab(activeTab);
  }

  function switchTab(tab) {
    activeTab = tab;
    const titles = {
      overview: ["Sales & Growth Overview", "Real-time KenLuxe boutique revenue, orders, and storefront performance"],
      products: ["Products Catalog", "Add new wigs or bundles, upload photos, adjust pricing, or feature styles on Home"],
      orders: ["Orders & Sales", "Track online checkouts, update fulfillment status, or record walk-in boutique sales"],
      website: ["Live Website Editor", "Edit storefront headlines, announcement bar, WhatsApp contact, and shipping tiers"],
      promos: ["VIP Promo Codes", "Create and manage live checkout discount codes for campaigns and stylists"],
      concierge: ["Inquiries, Subscribers & Security", "Respond to client concierge dossiers, view subscribers, and manage admin password"]
    };
    const [t, sub] = titles[tab] || titles.overview;
    document.getElementById("admin-page-title").textContent = t;
    document.getElementById("admin-page-sub").textContent = sub;

    document.querySelectorAll(".admin-tab").forEach((el) => el.classList.add("hidden"));
    document.getElementById(`tab-${tab}`)?.classList.remove("hidden");

    document.querySelectorAll(".admin-nav-btn").forEach((btn) => {
      const isAct = btn.getAttribute("data-tab") === tab;
      btn.className = isAct
        ? "admin-nav-btn w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-bold bg-primary text-white shadow-sm transition-all"
        : "admin-nav-btn w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-xs font-semibold text-white/70 hover:bg-white/10 hover:text-white transition-all";
    });

    closeSidebar();
    if (tab === "overview") renderOverview();
    if (tab === "products") renderProductsTable();
    if (tab === "orders") renderOrders();
    if (tab === "website") hydrateWebsiteEditorForm();
    if (tab === "promos") renderPromos();
    if (tab === "concierge") renderConciergeTab();
  }

  // --- OVERVIEW & ANALYTICS ---
  function renderOverview() {
    const orders = getOrders().filter((o) => o.status !== "Cancelled");
    const products = getProducts();
    const totalRevenue = orders.reduce((s, o) => s + Number(o.total || 0), 0);
    const avgOrder = orders.length ? totalRevenue / orders.length : 0;
    const totalUnits = orders.reduce((s, o) => s + Number(o.itemCount || 1), 0);

    document.getElementById("kpi-cards").innerHTML = `
      <div class="bg-surface-container-lowest rounded-2xl p-4 sm:p-5 shadow-sm border border-outline-variant/25">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Total Revenue</span>
          <span class="w-9 h-9 rounded-xl bg-tertiary-container/20 text-tertiary flex items-center justify-center"><span class="material-symbols-outlined text-[20px]">payments</span></span>
        </div>
        <p class="text-2xl sm:text-3xl font-black text-on-surface mt-2">${KenLuxe.formatMoney(totalRevenue)}</p>
        <p class="text-[11px] font-bold text-emerald-700 mt-1 flex items-center gap-0.5"><span class="material-symbols-outlined text-[14px]">trending_up</span> +28.4% growth this month</p>
      </div>

      <div class="bg-surface-container-lowest rounded-2xl p-4 sm:p-5 shadow-sm border border-outline-variant/25">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Total Orders</span>
          <span class="w-9 h-9 rounded-xl bg-secondary-container text-primary flex items-center justify-center"><span class="material-symbols-outlined text-[20px]">shopping_bag</span></span>
        </div>
        <p class="text-2xl sm:text-3xl font-black text-on-surface mt-2">${orders.length}</p>
        <p class="text-[11px] text-on-surface-variant mt-1">${totalUnits} luxury hair pieces sold</p>
      </div>

      <div class="bg-surface-container-lowest rounded-2xl p-4 sm:p-5 shadow-sm border border-outline-variant/25">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Avg Order Value</span>
          <span class="w-9 h-9 rounded-xl bg-tertiary-container/20 text-tertiary flex items-center justify-center"><span class="material-symbols-outlined text-[20px]">diamond</span></span>
        </div>
        <p class="text-2xl sm:text-3xl font-black text-primary mt-2">${KenLuxe.formatMoney(avgOrder)}</p>
        <p class="text-[11px] font-semibold text-tertiary mt-1">+11.2% via 3-bundle upsells</p>
      </div>

      <div class="bg-surface-container-lowest rounded-2xl p-4 sm:p-5 shadow-sm border border-outline-variant/25">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">Active Catalog</span>
          <span class="w-9 h-9 rounded-xl bg-secondary-container text-primary flex items-center justify-center"><span class="material-symbols-outlined text-[20px]">inventory_2</span></span>
        </div>
        <p class="text-2xl sm:text-3xl font-black text-on-surface mt-2">${products.length}</p>
        <p class="text-[11px] text-on-surface-variant mt-1">${products.filter((p) => p.featured).length} featured on Home</p>
      </div>
    `;

    renderRevenueChart(totalRevenue);
    renderCategoryBreakdown(orders);

    // Recent orders
    const recentWrap = document.getElementById("overview-recent-orders");
    recentWrap.innerHTML = getOrders().slice(0, 5).map((o) => `
      <div class="p-3 rounded-xl bg-surface-container-low flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-primary">${o.orderNumber}</span>
            <span class="text-[11px] text-on-surface font-semibold truncate">${o.customer || "VIP Client"}</span>
          </div>
          <p class="text-[10px] text-on-surface-variant mt-0.5">${o.date} • ${o.itemCount} pc • ${o.paymentMethod}</p>
        </div>
        <div class="text-right shrink-0">
          <span class="block text-xs font-black text-on-surface">${KenLuxe.formatMoney(o.total)}</span>
          <span class="inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${statusBadgeClass(o.status)}">${o.status}</span>
        </div>
      </div>
    `).join("");

    // Top products
    document.getElementById("overview-top-products").innerHTML = products.slice(0, 4).map((p, idx) => `
      <div class="flex items-center gap-3 p-2.5 rounded-xl bg-surface-container-low">
        <span class="w-6 h-6 rounded-full bg-obsidian text-tertiary-fixed text-[10px] font-bold flex items-center justify-center shrink-0">${idx + 1}</span>
        <img src="${p.image}" alt="${p.name}" class="w-11 h-12 rounded-lg object-cover shrink-0" />
        <div class="flex-1 min-w-0">
          <p class="text-xs font-bold text-on-surface truncate">${p.shortName || p.name}</p>
          <p class="text-[10px] text-on-surface-variant">${p.reviews} reviews • ${p.rating.toFixed(1)} ★</p>
        </div>
        <span class="text-xs font-black text-primary shrink-0">${KenLuxe.formatMoney(p.price)}</span>
      </div>
    `).join("");
  }

  function setChartRange(range) {
    chartRange = range;
    document.querySelectorAll(".chart-range-btn").forEach((b) => {
      const act = b.getAttribute("data-range") === range;
      b.className = act
        ? "chart-range-btn px-3 py-1.5 rounded-lg bg-surface-container-lowest text-primary shadow-sm"
        : "chart-range-btn px-3 py-1.5 rounded-lg text-on-surface-variant hover:text-on-surface";
    });
    const orders = getOrders().filter((o) => o.status !== "Cancelled");
    const totalRevenue = orders.reduce((s, o) => s + Number(o.total || 0), 0);
    renderRevenueChart(totalRevenue);
  }

  function renderRevenueChart(liveRev) {
    const datasets = {
      "7d": [
        { label: "Nov 20", val: 370 },
        { label: "Nov 21", val: 315 },
        { label: "Nov 22", val: 595 },
        { label: "Nov 23", val: 380 },
        { label: "Nov 24", val: 360 },
        { label: "Nov 25", val: 515 },
        { label: "Today", val: Math.max(465, Math.round(liveRev - 2535)) }
      ],
      "30d": [
        { label: "Wk 1", val: 1840 },
        { label: "Wk 2", val: 2390 },
        { label: "Wk 3", val: 2710 },
        { label: "This Wk", val: Math.max(3000, Math.round(liveRev)) }
      ],
      "6m": [
        { label: "Jun", val: 6420 },
        { label: "Jul", val: 7180 },
        { label: "Aug", val: 7950 },
        { label: "Sep", val: 8640 },
        { label: "Oct", val: 9480 },
        { label: "Nov", val: Math.max(11240, Math.round(8240 + liveRev)) }
      ]
    };

    const pts = datasets[chartRange] || datasets["7d"];
    const W = 620;
    const H = 220;
    const padX = 42;
    const padY = 26;
    const maxVal = Math.max(...pts.map((p) => p.val)) * 1.18;

    const coords = pts.map((p, i) => {
      const x = padX + (i * (W - padX * 2)) / Math.max(1, pts.length - 1);
      const y = H - padY - (p.val / maxVal) * (H - padY * 2);
      return { ...p, x, y };
    });

    const lineD = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(" ");
    const areaD = `${lineD} L ${coords[coords.length - 1].x.toFixed(1)} ${H - padY} L ${coords[0].x.toFixed(1)} ${H - padY} Z`;

    document.getElementById("revenue-chart-container").innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="w-full h-56 select-none">
        <defs>
          <linearGradient id="klAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7c1d3a" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#7c1d3a" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        ${[0.25, 0.5, 0.75, 1].map((r) => {
          const gy = H - padY - r * (H - padY * 2);
          return `<line x1="${padX}" y1="${gy}" x2="${W - padX}" y2="${gy}" stroke="#dfceb9" stroke-dasharray="4 4" stroke-width="1" />`;
        }).join("")}
        <path d="${areaD}" fill="url(#klAreaGrad)" />
        <path d="${lineD}" fill="none" stroke="#7c1d3a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        ${coords.map((c) => `
          <g>
            <circle cx="${c.x}" cy="${c.y}" r="5.5" fill="#d4af37" stroke="#ffffff" stroke-width="2.5" />
            <text x="${c.x}" y="${c.y - 11}" text-anchor="middle" fill="#1e1614" font-size="10" font-weight="700">$${c.val.toLocaleString()}</text>
            <text x="${c.x}" y="${H - 6}" text-anchor="middle" fill="#8a756b" font-size="10" font-weight="600">${c.label}</text>
          </g>
        `).join("")}
      </svg>
    `;
  }

  function renderCategoryBreakdown(orders) {
    const totals = { bundles: 0, wigs: 0, "hd-lace": 0, frontals: 0, "tape-ins": 0 };
    orders.forEach((o) => {
      (o.items || []).forEach((it) => {
        const key = totals[it.category] !== undefined ? it.category : "bundles";
        totals[key] += Number(it.price || 0) * Number(it.qty || 1);
      });
    });
    const grand = Object.values(totals).reduce((a, b) => a + b, 0) || 1;
    const labels = [
      ["bundles", "Raw Virgin Bundles", "bg-primary"],
      ["wigs", "Boutique & Glueless Wigs", "bg-tertiary-container"],
      ["frontals", "Swiss HD Frontals", "bg-obsidian"],
      ["tape-ins", "Invisible Tape-Ins", "bg-secondary"],
      ["hd-lace", "HD Lace Closures", "bg-tertiary"]
    ];
    document.getElementById("category-breakdown").innerHTML = labels.map(([k, name, color]) => {
      const pct = Math.round((totals[k] / grand) * 100);
      return `
        <div class="space-y-1">
          <div class="flex justify-between text-xs">
            <span class="font-semibold text-on-surface">${name}</span>
            <span class="font-bold text-on-surface-variant">${KenLuxe.formatMoney(totals[k])} (${pct}%)</span>
          </div>
          <div class="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
            <div class="h-full rounded-full ${color}" style="width:${Math.max(4, pct)}%"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  // --- PRODUCTS CRUD ---
  function renderProductsTable() {
    const q = (document.getElementById("admin-prod-search")?.value || "").trim().toLowerCase();
    const cat = document.getElementById("admin-prod-cat-filter")?.value || "all";
    const list = getProducts().filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.textureLabel.toLowerCase().includes(q)) return false;
      return true;
    });

    const tbody = document.getElementById("admin-products-tbody");
    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-on-surface-variant">No products match your search.</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map((p) => `
      <tr class="hover:bg-surface-container-low/60 transition-colors">
        <td class="py-3 px-4">
          <div class="flex items-center gap-3">
            <img src="${p.image}" alt="${p.name}" class="w-11 h-14 rounded-lg object-cover bg-surface-container shrink-0" />
            <div class="min-w-0">
              <p class="font-bold text-on-surface line-clamp-1">${p.name}</p>
              <p class="text-[11px] text-on-surface-variant">${p.textureLabel} ${p.badge ? `• <span class="text-tertiary font-semibold">${p.badge}</span>` : ""}</p>
            </div>
          </div>
        </td>
        <td class="py-3 px-3"><span class="px-2.5 py-1 rounded-full bg-surface-container text-[10px] font-bold uppercase">${p.category}</span></td>
        <td class="py-3 px-3 text-on-surface-variant">${p.lengthRange}</td>
        <td class="py-3 px-3 font-black text-primary">${KenLuxe.formatMoney(p.price)}</td>
        <td class="py-3 px-3 text-center">
          <button type="button" onclick="AdminApp.toggleFeatured('${p.id}')" title="Toggle Featured on Home" class="w-8 h-8 rounded-full hover:bg-surface-container inline-flex items-center justify-center">
            <span class="material-symbols-outlined text-[20px] ${p.featured ? "text-tertiary icon-filled" : "text-outline"}">star</span>
          </button>
        </td>
        <td class="py-3 px-4 text-right">
          <div class="inline-flex items-center gap-1.5">
            <button type="button" onclick="AdminApp.openProductModal('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-surface-container hover:bg-primary hover:text-white text-[11px] font-bold transition-colors">Edit</button>
            <button type="button" onclick="AdminApp.deleteProduct('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-error-container/60 hover:bg-error hover:text-white text-on-error-container text-[11px] font-bold transition-colors">Remove</button>
          </div>
        </td>
      </tr>
    `).join("");
  }

  function renderGalleryPicker() {
    const box = document.getElementById("pf-gallery-picker");
    if (!box) return;
    box.innerHTML = STUDIO_GALLERY.map((src) => `
      <button type="button" onclick="AdminApp.pickGalleryImage('${src}')" class="w-11 h-13 w-11 h-12 rounded-lg overflow-hidden shrink-0 border-2 border-transparent hover:border-primary transition-all">
        <img src="${src}" alt="Gallery option" class="w-full h-full object-cover" />
      </button>
    `).join("");
  }

  function pickGalleryImage(src) {
    document.getElementById("pf-image-url").value = src;
    document.getElementById("pf-image-preview").src = src;
  }

  function handleImageUpload(input) {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      // Compress via canvas so localStorage stays fast
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 700;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", 0.82);
        pickGalleryImage(compressed);
        KenLuxe.showToast("Photo uploaded & ready!");
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function openProductModal(productId = null) {
    const modal = document.getElementById("product-modal");
    const form = document.getElementById("product-editor-form");
    form.reset();

    if (productId) {
      const p = getProducts().find((x) => x.id === productId);
      if (p) {
        document.getElementById("prod-modal-title").textContent = "Edit Product";
        document.getElementById("pf-id").value = p.id;
        document.getElementById("pf-name").value = p.name;
        document.getElementById("pf-category").value = p.category;
        document.getElementById("pf-texture").value = p.texture;
        document.getElementById("pf-price").value = p.price;
        document.getElementById("pf-compare").value = p.compareAtPrice || "";
        document.getElementById("pf-lengths").value = p.lengthRange;
        document.getElementById("pf-badge").value = p.badge || "";
        document.getElementById("pf-desc").value = p.description;
        document.getElementById("pf-featured").checked = !!p.featured;
        pickGalleryImage(p.image);
      }
    } else {
      document.getElementById("prod-modal-title").textContent = "Add New Product";
      document.getElementById("pf-id").value = "";
      pickGalleryImage("assets/images/prod-bodywave-hero.jpg");
    }

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function closeProductModal() {
    const modal = document.getElementById("product-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  function toggleFeatured(id) {
    const list = getProducts();
    const item = list.find((p) => p.id === id);
    if (!item) return;
    item.featured = !item.featured;
    saveProducts(list);
    renderProductsTable();
    KenLuxe.showToast(item.featured ? "Featured on Home Page!" : "Removed from Home Featured");
  }

  function deleteProduct(id) {
    const p = getProducts().find((x) => x.id === id);
    if (!p) return;
    if (!confirm(`Remove "${p.name}" from your live KenLuxe store?`)) return;
    saveProducts(getProducts().filter((x) => x.id !== id));
    renderProductsTable();
    KenLuxe.showToast("Product removed from live storefront");
  }

  // --- ORDERS ---
  function statusBadgeClass(st) {
    if (st === "Delivered") return "bg-emerald-100 text-emerald-800";
    if (st === "Shipped") return "bg-blue-100 text-blue-800";
    if (st === "Cancelled") return "bg-red-100 text-red-800";
    return "bg-tertiary-fixed text-on-tertiary-fixed";
  }

  function renderOrders() {
    const filter = document.getElementById("admin-order-status-filter")?.value || "all";
    const orders = getOrders().filter((o) => filter === "all" || o.status === filter);
    const tbody = document.getElementById("admin-orders-tbody");

    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-on-surface-variant">No orders in this status.</td></tr>`;
      return;
    }

    tbody.innerHTML = orders.map((o) => `
      <tr class="hover:bg-surface-container-low/60">
        <td class="py-3.5 px-4">
          <span class="font-bold text-primary block">${o.orderNumber}</span>
          <span class="text-[10px] text-on-surface-variant">${o.date}</span>
        </td>
        <td class="py-3.5 px-3">
          <span class="font-bold text-on-surface block">${o.customer || "VIP Client"}</span>
          <span class="text-[10px] text-on-surface-variant">${o.email || o.phone || ""}</span>
        </td>
        <td class="py-3.5 px-3 max-w-xs">
          ${(o.items || []).map((i) => `<p class="text-[11px] text-on-surface truncate">${i.qty}× ${i.name} (${i.length})</p>`).join("") || `${o.itemCount} luxury items`}
        </td>
        <td class="py-3.5 px-3 text-on-surface-variant">${o.paymentMethod}</td>
        <td class="py-3.5 px-3 font-black text-on-surface">${KenLuxe.formatMoney(o.total)}</td>
        <td class="py-3.5 px-4">
          <select onchange="AdminApp.updateOrderStatus('${o.orderNumber}', this.value)" class="h-8 px-2.5 rounded-lg text-[11px] font-bold focus:outline-none ${statusBadgeClass(o.status)}">
            ${["Preparing", "Shipped", "Delivered", "Cancelled"].map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
          </select>
        </td>
      </tr>
    `).join("");
  }

  function updateOrderStatus(orderNum, newStatus) {
    const orders = getOrders();
    const target = orders.find((o) => o.orderNumber === orderNum);
    if (!target) return;
    target.status = newStatus;
    saveOrders(orders);
    renderOrders();
    KenLuxe.showToast(`Order ${orderNum} updated to ${newStatus}`);
  }

  function openManualSaleModal() {
    const sel = document.getElementById("ms-product");
    sel.innerHTML = getProducts().map((p) => `<option value="${p.id}">${p.shortName || p.name} (${KenLuxe.formatMoney(p.price)})</option>`).join("");
    const m = document.getElementById("manual-sale-modal");
    m.classList.remove("hidden");
    m.classList.add("flex");
  }

  function closeManualSaleModal() {
    const m = document.getElementById("manual-sale-modal");
    m.classList.add("hidden");
    m.classList.remove("flex");
  }

  // --- WEBSITE LIVE EDITOR ---
  function hydrateWebsiteEditorForm() {
    const b = window.KENLUXE_BRAND;
    document.getElementById("ed-announcement").value = b.announcement || "";
    document.getElementById("ed-tagline").value = b.tagline || "";
    document.getElementById("ed-hero-1").value = b.heroHeadline || "Luxury Hair.";
    document.getElementById("ed-hero-accent").value = b.heroHighlight || "Limitless";
    document.getElementById("ed-hero-2").value = b.heroHeadlineEnd || "Confidence.";
    document.getElementById("ed-hero-sub").value = b.heroSubtitle || "";
    document.getElementById("ed-phone").value = b.phoneDisplay || "";
    document.getElementById("ed-email").value = b.email || "";
    document.getElementById("ed-location").value = b.location || "";
    document.getElementById("ed-hours").value = b.hours || "";
    document.getElementById("ed-free-std").value = b.freeShippingThreshold || 250;
    document.getElementById("ed-free-exp").value = b.expressFreeThreshold || 440;
  }

  // --- PROMOS ---
  function renderPromos() {
    const listEl = document.getElementById("admin-promos-list");
    const entries = Object.entries(window.KENLUXE_PROMOS || {});
    if (entries.length === 0) {
      listEl.innerHTML = `<p class="text-xs text-on-surface-variant">No active promo codes.</p>`;
      return;
    }
    listEl.innerHTML = entries.map(([code, info]) => `
      <div class="p-4 rounded-xl bg-surface-container-low flex items-center justify-between gap-3">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-mono text-sm font-black text-primary">${code}</span>
            <span class="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold">-${info.percent}%</span>
          </div>
          <p class="text-xs text-on-surface-variant mt-0.5">${info.label}</p>
        </div>
        <button type="button" onclick="AdminApp.deletePromo('${code}')" class="px-3 py-1.5 rounded-lg bg-error-container/60 text-on-error-container hover:bg-error hover:text-white text-xs font-bold transition-colors">Delete</button>
      </div>
    `).join("");
  }

  function deletePromo(code) {
    delete window.KENLUXE_PROMOS[code];
    localStorage.setItem("kenluxe_admin_promos_v1", JSON.stringify(window.KENLUXE_PROMOS));
    renderPromos();
    KenLuxe.showToast(`Removed promo code ${code}`);
  }

  // --- CONCIERGE & SUBSCRIBERS ---
  function renderConciergeTab() {
    const inqs = getInquiries();
    const subs = getSubscribers();
    document.getElementById("inquiry-count-pill").textContent = `${inqs.length} Inquiries`;
    document.getElementById("sub-count-pill").textContent = `${subs.length} Subscribers`;

    const inqBox = document.getElementById("admin-inquiries-list");
    if (inqs.length === 0) {
      inqBox.innerHTML = `<div class="p-6 text-center rounded-xl bg-surface-container-low text-xs text-on-surface-variant">No new client inquiries yet. Inquiries submitted on the Contact Concierge page appear here automatically.</div>`;
    } else {
      inqBox.innerHTML = inqs.map((q) => `
        <div class="p-4 rounded-xl bg-surface-container-low space-y-2 border border-outline-variant/20">
          <div class="flex items-center justify-between gap-2">
            <div>
              <span class="text-xs font-bold text-on-surface">${q.name}</span>
              <span class="ml-2 px-2 py-0.5 rounded-full bg-secondary-container text-primary text-[10px] font-bold">${q.topic}</span>
            </div>
            <span class="text-[10px] text-on-surface-variant">${q.date}</span>
          </div>
          <p class="text-xs text-on-surface-variant">${q.message}</p>
          <div class="flex items-center justify-between pt-1 text-[11px]">
            <span class="text-outline">${q.email} • ${q.phone}</span>
            <a href="mailto:${q.email}?subject=Re: KenLuxe Concierge Inquiry (${encodeURIComponent(q.topic)})" class="font-bold text-primary hover:underline">Reply Email →</a>
          </div>
        </div>
      `).join("");
    }

    const subBox = document.getElementById("admin-subscribers-list");
    if (subs.length === 0) {
      subBox.innerHTML = `<p class="text-xs text-on-surface-variant">New Beauty Circle signups from the home page will appear here.</p>`;
    } else {
      subBox.innerHTML = subs.map((s) => `
        <div class="p-2.5 rounded-lg bg-surface-container-low flex items-center justify-between text-xs">
          <span class="font-semibold text-on-surface truncate">${s.email}</span>
          <span class="text-[10px] text-outline shrink-0 ml-2">${s.date}</span>
        </div>
      `).join("");
    }
  }

  // --- FORM BINDINGS ---
  function bindForms() {
    // Login form
    document.getElementById("admin-login-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim().toLowerCase();
      const pass = document.getElementById("login-password").value;
      const creds = getCreds();
      const err = document.getElementById("login-error");

      if (email === creds.email.toLowerCase() && pass === creds.password) {
        err.classList.add("hidden");
        sessionStorage.setItem(SESSION_KEY, "1");
        localStorage.setItem(SESSION_KEY, "1");
        showDashboard();
        KenLuxe.showToast("Welcome back to KenLuxe Admin!");
      } else {
        err.textContent = "Invalid admin email or password. Use auto-fill for default credentials.";
        err.classList.remove("hidden");
      }
    });

    // Product search & filter
    document.getElementById("admin-prod-search")?.addEventListener("input", renderProductsTable);
    document.getElementById("admin-prod-cat-filter")?.addEventListener("change", renderProductsTable);

    // Product Add / Edit form
    document.getElementById("product-editor-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const idVal = document.getElementById("pf-id").value;
      const name = document.getElementById("pf-name").value.trim();
      const category = document.getElementById("pf-category").value;
      const texture = document.getElementById("pf-texture").value;
      const price = Number(document.getElementById("pf-price").value);
      const compareVal = document.getElementById("pf-compare").value;
      const lengthRange = document.getElementById("pf-lengths").value.trim() || '16" - 28"';
      const badge = document.getElementById("pf-badge").value.trim();
      const image = document.getElementById("pf-image-url").value;
      const description = document.getElementById("pf-desc").value.trim();
      const featured = document.getElementById("pf-featured").checked;

      const textureNames = { straight: "Straight", "body-wave": "Body Wave", "deep-wave": "Deep Wave", "water-wave": "Water Wave", curly: "Curly" };
      const list = getProducts();

      if (idVal) {
        const idx = list.findIndex((p) => p.id === idVal);
        if (idx > -1) {
          list[idx] = {
            ...list[idx],
            name,
            shortName: name,
            category,
            texture,
            textureLabel: textureNames[texture] || "Virgin",
            price,
            compareAtPrice: compareVal ? Number(compareVal) : undefined,
            lengthRange,
            badge,
            image,
            gallery: [image, ...(list[idx].gallery || []).filter((g) => g !== image)].slice(0, 4),
            description,
            featured
          };
        }
        KenLuxe.showToast(`Updated "${name}" live!`);
      } else {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + Date.now().toString().slice(-4);
        const newProd = {
          id: slug,
          name,
          shortName: name,
          category,
          texture,
          textureLabel: textureNames[texture] || "Virgin",
          origin: "100% Raw Virgin",
          price,
          compareAtPrice: compareVal ? Number(compareVal) : undefined,
          defaultLength: '20"',
          lengthRange,
          lengths: [
            { size: '16"', desc: "Shoulder Length", price },
            { size: '18"', desc: "Collarbone", price: price + 15 },
            { size: '20"', desc: "Mid-Back", price: price + 30 },
            { size: '22"', desc: "Waist Length", price: price + 45 },
            { size: '24"', desc: "Hip Length", price: price + 65 }
          ],
          rating: 5.0,
          reviews: 1,
          badge: badge || "New Drop",
          badgeColor: "bg-tertiary text-on-tertiary",
          tag: "100% Virgin",
          metaNote: "In Stock",
          featured,
          image,
          gallery: [image, "assets/images/pdp-thumb-3.jpg"],
          description,
          longevity: "Lasts 2+ years with proper care. Heat-safe up to 450°F and cuticle aligned.",
          specs: {
            weight: "100g ± 5g",
            weft: "Reinforced Double Weft / Swiss HD",
            color: "Natural 1B",
            shedding: "Zero tangling, minimal shedding"
          },
          texturesAvailable: [textureNames[texture] || "Body Wave", "Silky Straight", "Deep Wave"]
        };
        list.unshift(newProd);
        KenLuxe.showToast(`Published "${name}" to live store!`);
      }

      saveProducts(list);
      closeProductModal();
      renderProductsTable();
    });

    // Manual Sale form
    document.getElementById("manual-sale-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const customer = document.getElementById("ms-customer").value.trim();
      const prodId = document.getElementById("ms-product").value;
      const qty = Math.max(1, parseInt(document.getElementById("ms-qty").value, 10));
      const channel = document.getElementById("ms-channel").value;
      const prod = getProducts().find((p) => p.id === prodId) || getProducts()[0];
      const now = new Date();
      const total = prod.price * qty;

      const orders = getOrders();
      orders.unshift({
        orderNumber: `KL-${Math.floor(100000 + Math.random() * 900000)}`,
        date: now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        isoDate: now.toISOString().slice(0, 10),
        customer,
        email: channel,
        items: [{ name: prod.shortName || prod.name, length: prod.defaultLength || '20"', qty, price: prod.price, category: prod.category }],
        itemCount: qty,
        total,
        paymentMethod: channel,
        status: "Delivered"
      });
      saveOrders(orders);
      closeManualSaleModal();
      e.target.reset();
      renderOrders();
      renderOverview();
      KenLuxe.showToast(`Recorded ${KenLuxe.formatMoney(total)} boutique sale!`);
    });

    // Website Live Editor form
    document.getElementById("website-editor-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const phone = document.getElementById("ed-phone").value.trim();
      const digits = phone.replace(/\D/g, "") || "14435444482";
      const updated = {
        ...window.KENLUXE_BRAND,
        announcement: document.getElementById("ed-announcement").value.trim(),
        tagline: document.getElementById("ed-tagline").value.trim(),
        heroHeadline: document.getElementById("ed-hero-1").value.trim(),
        heroHighlight: document.getElementById("ed-hero-accent").value.trim(),
        heroHeadlineEnd: document.getElementById("ed-hero-2").value.trim(),
        heroSubtitle: document.getElementById("ed-hero-sub").value.trim(),
        phoneDisplay: phone,
        phoneHref: `tel:+${digits}`,
        whatsappNumber: digits,
        email: document.getElementById("ed-email").value.trim(),
        location: document.getElementById("ed-location").value.trim(),
        hours: document.getElementById("ed-hours").value.trim(),
        freeShippingThreshold: Number(document.getElementById("ed-free-std").value) || 250,
        expressFreeThreshold: Number(document.getElementById("ed-free-exp").value) || 440
      };
      window.KENLUXE_BRAND = updated;
      localStorage.setItem("kenluxe_admin_brand_v1", JSON.stringify(updated));
      KenLuxe.showToast("Website changes published live!");
    });

    // Promo code creation
    document.getElementById("promo-create-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = document.getElementById("new-promo-code").value.trim().toUpperCase().replace(/\s+/g, "");
      const pct = Number(document.getElementById("new-promo-pct").value);
      const label = document.getElementById("new-promo-label").value.trim();
      if (!code || !pct) return;
      window.KENLUXE_PROMOS[code] = { percent: pct, label };
      localStorage.setItem("kenluxe_admin_promos_v1", JSON.stringify(window.KENLUXE_PROMOS));
      e.target.reset();
      renderPromos();
      KenLuxe.showToast(`Promo code ${code} is now live at checkout!`);
    });

    // Change Password
    document.getElementById("password-change-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const newPass = document.getElementById("new-admin-pass").value;
      const creds = getCreds();
      creds.password = newPass;
      localStorage.setItem(CRED_KEY, JSON.stringify(creds));
      e.target.reset();
      KenLuxe.showToast("Admin password updated securely!");
    });
  }

  function exportBackup() {
    const payload = {
      exportedAt: new Date().toISOString(),
      brand: window.KENLUXE_BRAND,
      products: getProducts(),
      promos: window.KENLUXE_PROMOS,
      orders: getOrders(),
      inquiries: getInquiries(),
      subscribers: getSubscribers()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kenluxe-store-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    KenLuxe.showToast("Store backup JSON downloaded!");
  }

  function resetDefaults() {
    if (!confirm("Reset website copy, promo codes, and product catalog back to original KenLuxe defaults?")) return;
    localStorage.removeItem("kenluxe_admin_brand_v1");
    localStorage.removeItem("kenluxe_admin_products_v1");
    localStorage.removeItem("kenluxe_admin_promos_v1");
    window.location.reload();
  }

  function openSidebar() {
    document.getElementById("admin-sidebar").classList.remove("-translate-x-full");
    document.getElementById("admin-sidebar-backdrop").classList.remove("hidden");
  }

  function closeSidebar() {
    document.getElementById("admin-sidebar").classList.add("-translate-x-full");
    document.getElementById("admin-sidebar-backdrop").classList.add("hidden");
  }

  window.AdminApp = {
    switchTab,
    setChartRange,
    openProductModal,
    closeProductModal,
    pickGalleryImage,
    handleImageUpload,
    toggleFeatured,
    deleteProduct,
    renderOrders,
    updateOrderStatus,
    openManualSaleModal,
    closeManualSaleModal,
    deletePromo,
    exportBackup,
    resetDefaults,
    openSidebar,
    closeSidebar,
    fillDemoCreds: () => {
      const c = getCreds();
      document.getElementById("login-email").value = c.email;
      document.getElementById("login-password").value = c.password;
    },
    togglePasswordVis: () => {
      const inp = document.getElementById("login-password");
      const icon = document.getElementById("login-eye-icon");
      if (inp.type === "password") {
        inp.type = "text";
        icon.textContent = "visibility_off";
      } else {
        inp.type = "password";
        icon.textContent = "visibility";
      }
    },
    logout: () => {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_KEY);
      showLogin();
      KenLuxe.showToast("Signed out of Admin Atelier");
    }
  };
})();
