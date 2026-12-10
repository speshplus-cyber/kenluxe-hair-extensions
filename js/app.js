// KenLuxe Hair Extensions — Shared E-Commerce State & UI Engine

(function () {
  const CART_KEY = "kenluxe_cart_v3";
  const WISHLIST_KEY = "kenluxe_wishlist_v1";
  const ORDERS_KEY = "kenluxe_orders_v1";

  // Ensure new/returning visitors start fresh when upgrading cart storage
  try {
    if (!localStorage.getItem("kenluxe_cart_v3_clean")) {
      localStorage.removeItem("kenluxe_cart_v1");
      localStorage.removeItem("kenluxe_cart_init_v1");
      localStorage.removeItem("kenluxe_cart_v2");
      localStorage.setItem("kenluxe_cart_v3_clean", "1");
    }
  } catch {}

  // --- State Helpers ---
  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
    updateAllCartBadges();
    renderCartDrawer();
    syncCardCartButtons(cart);
    window.dispatchEvent(new CustomEvent("kenluxe:cart-updated", { detail: { cart } }));
  }

  function getWishlist() {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveWishlist(list) {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    } catch {}
    syncWishlistButtons();
    window.dispatchEvent(new CustomEvent("kenluxe:wishlist-updated", { detail: { list } }));
  }

  function getOrders() {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {}
  }

  function getProductById(id) {
    return (window.KENLUXE_PRODUCTS || []).find((p) => p.id === id) || (window.KENLUXE_PRODUCTS || [])[0];
  }

  function addToCart(productId, options = {}) {
    const product = getProductById(productId);
    if (!product) return;
    const length = options.length || product.defaultLength || '20"';
    const texture = options.texture || product.textureLabel || "Natural";
    const price = typeof options.price === "number" ? options.price : product.price;
    const qty = Math.max(1, parseInt(options.qty || 1, 10));
    const cartKey = `${product.id}|${length}|${texture}`;

    const cart = getCart();
    const existing = cart.find((item) => item.cartKey === cartKey);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        cartKey,
        productId: product.id,
        name: options.name || product.shortName || product.name,
        price,
        length,
        texture,
        color: options.color || "Natural Black 1B",
        tag: product.tag || "100% Virgin",
        image: options.image || product.image,
        qty
      });
    }
    saveCart(cart);
    showToast(`Added ${product.shortName || product.name} to your bag`);
    if (options.openDrawer) {
      window.KenLuxe?.openCartDrawer();
    }
  }

  function updateCartQty(cartKey, delta) {
    const cart = getCart();
    const idx = cart.findIndex((i) => i.cartKey === cartKey);
    if (idx === -1) return;
    const nextQty = cart[idx].qty + delta;
    if (nextQty <= 0) {
      cart.splice(idx, 1);
      saveCart(cart);
      showToast("Item removed from bag");
      return;
    }
    cart[idx].qty = Math.min(20, nextQty);
    saveCart(cart);
  }

  function removeCartItem(cartKey) {
    const cart = getCart().filter((i) => i.cartKey !== cartKey);
    saveCart(cart);
    showToast("Item removed from bag");
  }

  function clearCart(notify = false) {
    saveCart([]);
    if (notify) showToast("Shopping bag cleared");
  }

  function getProductCartQty(productId, cartList = getCart()) {
    return cartList
      .filter((i) => i.productId === productId)
      .reduce((sum, i) => sum + (i.qty || 1), 0);
  }

  function stepProductCart(productId, delta) {
    const cart = getCart();
    const targetIdx = cart.findIndex((i) => i.productId === productId);
    if (targetIdx === -1) {
      if (delta > 0) addToCart(productId, { openDrawer: true });
      return;
    }
    const nextQty = cart[targetIdx].qty + delta;
    if (nextQty <= 0) {
      cart.splice(targetIdx, 1);
      saveCart(cart);
      showToast("Item removed from bag");
      return;
    }
    cart[targetIdx].qty = Math.min(20, nextQty);
    saveCart(cart);
  }

  function buildCardActionHtml(pId, quickView = true, inBagQty = 0) {
    if (inBagQty > 0) {
      return `
        <div class="flex items-center justify-between gap-1.5 rounded-xl bg-secondary-container/70 border border-primary/25 p-1">
          <button type="button" onclick="KenLuxe.stepProductCart('${pId}', -1)" aria-label="${inBagQty === 1 ? "Remove from bag" : "Decrease quantity"}" class="kl-touch-btn rounded-lg bg-surface text-on-surface hover:text-error flex items-center justify-center font-bold shadow-sm active:scale-90 transition-transform">${inBagQty === 1 ? '<span class="material-symbols-outlined text-[16px] text-error">delete_outline</span>' : "−"}</button>
          <a href="/bag" class="flex-1 text-center text-[11px] font-bold text-primary leading-tight">In Bag (${inBagQty})</a>
          <button type="button" onclick="KenLuxe.stepProductCart('${pId}', 1)" aria-label="Add one more" class="kl-touch-btn rounded-lg bg-primary text-on-primary flex items-center justify-center font-bold shadow-sm active:scale-90 transition-transform">+</button>
        </div>
      `;
    }
    if (quickView) {
      return `
        <div class="grid grid-cols-2 gap-1.5">
          <a href="/product?id=${encodeURIComponent(pId)}" class="kl-touch-btn py-2 px-2 bg-surface-container text-on-surface hover:bg-surface-container-high text-[10px] sm:text-[11px] font-semibold rounded-lg flex items-center justify-center transition-colors">Details</a>
          <button type="button" onclick="KenLuxe.addToCart('${pId}', {openDrawer:true})" class="kl-touch-btn py-2 px-2 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-[10px] sm:text-[11px] font-semibold rounded-lg flex items-center justify-center gap-1 transition-colors active:scale-95">
            <span class="material-symbols-outlined text-[14px]">add_shopping_cart</span>
            <span>Add</span>
          </button>
        </div>
      `;
    }
    return `
      <button type="button" onclick="KenLuxe.addToCart('${pId}', {openDrawer:true})" class="kl-touch-btn w-full py-2.5 bg-surface-container text-on-surface hover:bg-obsidian hover:text-tertiary-fixed rounded-xl text-[11px] font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5">
        <span class="material-symbols-outlined text-[15px]">add</span>
        <span>Add to Bag</span>
      </button>
    `;
  }

  function syncCardCartButtons(cartList = getCart()) {
    document.querySelectorAll("[data-card-actions]").forEach((wrap) => {
      const pId = wrap.getAttribute("data-card-actions");
      const qv = wrap.getAttribute("data-quick-view") !== "false";
      if (!pId) return;
      wrap.innerHTML = buildCardActionHtml(pId, qv, getProductCartQty(pId, cartList));
    });
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartSubtotal() {
    return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    let saved = false;
    if (idx > -1) {
      list.splice(idx, 1);
      showToast("Removed from Wishlist");
    } else {
      list.push(productId);
      saved = true;
      showToast("Saved to your KenLuxe Wishlist");
    }
    saveWishlist(list);
    return saved;
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function syncWishlistButtons() {
    const list = getWishlist();
    document.querySelectorAll("[data-wishlist-id]").forEach((btn) => {
      const id = btn.getAttribute("data-wishlist-id");
      const icon = btn.querySelector(".material-symbols-outlined");
      if (!icon) return;
      if (list.includes(id)) {
        icon.textContent = "favorite";
        icon.classList.add("icon-filled", "text-error");
      } else {
        icon.textContent = "favorite_border";
        icon.classList.remove("icon-filled", "text-error");
      }
    });
  }

  function formatMoney(num) {
    return `$${Number(num).toFixed(2)}`;
  }

  function getWhatsAppUrl(message) {
    const phone = window.KENLUXE_BRAND.whatsappNumber;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function openWhatsApp(message) {
    window.open(getWhatsAppUrl(message || "Hello KenLuxe Hair Extensions!"), "_blank", "noopener,noreferrer");
  }

  // --- Toast Notification ---
  let toastTimer = null;
  function showToast(text, icon = "check_circle") {
    let toast = document.getElementById("kl-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "kl-toast";
      toast.className = "fixed bottom-20 lg:bottom-8 left-1/2 -translate-x-1/2 z-[72] pointer-events-none transition-all duration-300 opacity-0 translate-y-4";
      toast.innerHTML = `
        <div class="px-5 py-2.5 rounded-full bg-obsidian text-surface text-xs font-medium shadow-luxe-lg flex items-center gap-2 border border-tertiary-container/30 whitespace-nowrap">
          <span id="kl-toast-icon" class="material-symbols-outlined text-[16px] text-tertiary-fixed">check_circle</span>
          <span id="kl-toast-msg"></span>
        </div>
      `;
      document.body.appendChild(toast);
    }
    document.getElementById("kl-toast-icon").textContent = icon;
    document.getElementById("kl-toast-msg").textContent = text;
    toast.classList.remove("opacity-0", "translate-y-4");
    toast.classList.add("opacity-100", "translate-y-0");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add("opacity-0", "translate-y-4");
      toast.classList.remove("opacity-100", "translate-y-0");
    }, 2600);
  }

  // --- Badges ---
  function updateAllCartBadges() {
    const count = getCartCount();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = count;
      if (count === 0) {
        el.classList.add("scale-0");
      } else {
        el.classList.remove("scale-0");
      }
    });
  }

  // --- Shared Layout Injection (Header, Footer, Mobile Nav, Drawers, Modals) ---
  function renderSharedChrome(activePage) {
    if (document.body) {
      document.body.dataset.page = activePage || "";
    }
    const headerSlot = document.getElementById("site-header");
    const footerSlot = document.getElementById("site-footer");
    const mobileNavSlot = document.getElementById("mobile-bottom-nav");

    const navLink = (href, label, key) => {
      const isActive = activePage === key;
      return `<a href="${href}" class="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] transition-colors py-1 relative ${
        isActive ? "text-primary after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-1 after:h-[2px] after:bg-tertiary-container" : "text-on-surface hover:text-primary"
      }">${label}</a>`;
    };

    const topAnnouncement =
      window.KENLUXE_BRAND.announcement ||
      "Welcome to KenLuxe — Free Luxury Shipping Over $250 • Code LUXE10 for 10% Off";
    const announcementChunk = `
      <span class="inline-flex items-center gap-6 px-4 whitespace-nowrap">
        <span class="inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-tertiary-fixed shrink-0"></span><span>${topAnnouncement}</span></span>
        <span class="inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-tertiary-container shrink-0"></span><span>30&quot; Bone Straight Wigs • $650</span></span>
        <span class="inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-tertiary-fixed shrink-0"></span><span>Pre-Separated Crochet &amp; Swiss HD Lace</span></span>
        <span class="inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-tertiary-container shrink-0"></span><span>24/7 WhatsApp Stylist Concierge: ${window.KENLUXE_BRAND.phoneDisplay}</span></span>
      </span>
    `;

    if (headerSlot) {
      headerSlot.innerHTML = `
        <header class="fixed top-0 inset-x-0 z-50 pt-safe bg-surface border-b border-outline-variant/40 shadow-[0_2px_16px_rgba(29,27,32,0.07)] overflow-hidden">
          <!-- Rotating Horizontal Announcement Bar -->
          <div class="bg-obsidian py-1.5 overflow-hidden">
            <div class="announcement-marquee-track text-[10px] sm:text-[11px] font-medium tracking-[0.18em] text-tertiary-fixed uppercase">
              ${announcementChunk}
              ${announcementChunk}
            </div>
          </div>
          <!-- Main Header Row -->
          <div class="max-w-7xl mx-auto h-16 lg:h-[72px] px-4 lg:px-8 flex items-center justify-between gap-4">
            <!-- Left: Mobile Menu + Editorial Wordmark -->
            <div class="flex items-center gap-2.5 lg:gap-4">
              <button type="button" onclick="KenLuxe.openMobileMenu()" aria-label="Open Navigation Menu" class="lg:hidden w-10 h-10 -ml-1 flex items-center justify-center rounded-lg text-on-surface hover:bg-surface-container transition-colors">
                <span class="material-symbols-outlined text-[24px]">menu</span>
              </button>
              <a href="/" class="flex flex-col leading-none group">
                <span class="text-base lg:text-lg font-headline font-bold tracking-[0.22em] text-on-surface group-hover:text-primary transition-colors uppercase">KenLuxe</span>
                <span class="text-[9px] tracking-[0.22em] text-tertiary font-semibold uppercase mt-0.5">Hair Extensions</span>
              </a>
            </div>

            <!-- Center: Desktop Navigation -->
            <nav aria-label="Primary Navigation" class="hidden lg:flex items-center gap-6">
              ${navLink("/", "Home", "home")}
              ${navLink("/shop", "Shop All", "shop")}
              ${navLink("/shop?category=crochet", "Crochet Hair", "crochet")}
              ${navLink("/shop?category=wigs", "Wigs", "wigs")}
              ${navLink("/about", "Boutique", "about")}
              ${navLink("/book", "Book Now", "book")}
              ${navLink("/contact", "Concierge", "contact")}
            </nav>

            <!-- Right: Utility Icons -->
            <div class="flex items-center gap-1 sm:gap-2">
              <a href="/book" class="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full btn-gold text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                <span class="material-symbols-outlined text-[15px]">calendar_month</span>
                <span>Book</span>
              </a>
              <button type="button" onclick="KenLuxe.openWhatsApp('Hello KenLuxe Hair Extensions! I would love assistance choosing my luxury hair.')" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" class="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[#25D366]/12 hover:bg-[#25D366] text-[#128C7E] hover:text-white border border-[#25D366]/35 text-[11px] font-bold tracking-wide transition-all">
                <svg viewBox="0 0 32 32" class="w-4 h-4 fill-current shrink-0" aria-hidden="true"><path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.67-1.75a12.75 12.75 0 0 0 6.23 1.62h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.002 3.2zm0 23.4h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.58 10.58 0 0 1-1.63-5.67c0-5.85 4.76-10.61 10.61-10.61 2.83 0 5.5 1.1 7.5 3.1a10.54 10.54 0 0 1 3.1 7.51c0 5.85-4.76 10.6-10.62 10.6zm5.82-7.95c-.32-.16-1.88-.93-2.18-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.44 5.45 4.82.76.33 1.36.53 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z"/></svg>
                <span class="hidden xl:inline">WhatsApp</span>
              </button>
              <button type="button" onclick="KenLuxe.openSearchModal()" aria-label="Search Products" class="w-10 h-10 flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container hover:text-primary transition-colors">
                <span class="material-symbols-outlined text-[22px]">search</span>
              </button>
              <button type="button" onclick="KenLuxe.openCartDrawer()" aria-label="Shopping Bag" class="relative w-10 h-10 flex items-center justify-center rounded-full text-on-surface hover:bg-surface-container hover:text-primary transition-colors">
                <span class="material-symbols-outlined text-[22px]">shopping_bag</span>
                <span data-cart-count class="absolute top-1.5 right-1 min-w-[17px] h-[17px] px-1 bg-tertiary text-on-tertiary text-[10px] font-bold rounded-full flex items-center justify-center transition-transform">0</span>
              </button>
              <button type="button" onclick="KenLuxe.openAccountModal()" aria-label="VIP Account & Wishlist" class="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center ml-0.5 hover:bg-on-primary-fixed-variant transition-colors shadow-sm">
                <span class="material-symbols-outlined text-[18px]">person</span>
              </button>
            </div>
          </div>
        </header>
      `;
    }

    if (footerSlot) {
      footerSlot.innerHTML = `
        <footer class="mt-16 bg-obsidian text-surface-container-low">
          <div class="max-w-7xl mx-auto px-5 lg:px-8 pt-14 pb-10">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
              <!-- Brand Column -->
              <div class="lg:col-span-4 flex flex-col gap-4">
                <a href="/" class="inline-block w-fit">
                  <img src="assets/images/kenluxe-logo.jpg" alt="KenLuxe Hair Extensions Logo" class="h-20 w-auto object-contain logo-blend-dark" />
                </a>
                <p class="text-xs text-white/70 leading-relaxed max-w-sm">
                  Pure 100% cuticle-aligned virgin hair bundles, invisible Swiss HD lace frontals, and bespoke ready-to-wear boutique wig units crafted to make every woman look luxe and feel confident.
                </p>
                <div class="flex items-center gap-3 pt-1">
                  <a href="${window.KENLUXE_BRAND.instagramUrl || 'https://www.instagram.com/kenluxe_hair/'}" target="_blank" rel="noopener noreferrer" aria-label="Instagram @kenluxe_hair" title="Follow @kenluxe_hair on Instagram" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-tertiary-container hover:text-obsidian text-xs font-semibold transition-colors">
                    <span class="material-symbols-outlined text-[16px]">photo_camera</span>
                    <span>@kenluxe_hair</span>
                  </a>
                  <button type="button" onclick="KenLuxe.openWhatsApp('Hello KenLuxe Hair Extensions!')" aria-label="WhatsApp Concierge" class="w-9 h-9 rounded-full bg-white/10 hover:bg-tertiary-container hover:text-obsidian flex items-center justify-center transition-colors">
                    <span class="material-symbols-outlined text-[18px]">chat</span>
                  </button>
                </div>
              </div>

              <!-- Quick Links -->
              <div class="lg:col-span-2 flex flex-col gap-2.5 text-xs">
                <h4 class="font-bold uppercase tracking-[0.18em] text-tertiary-fixed text-[11px] mb-1">Shop</h4>
                <a href="/shop" class="text-white/75 hover:text-tertiary-fixed transition-colors">Shop All Hair</a>
                <a href="/shop?category=crochet" class="text-white/75 hover:text-tertiary-fixed transition-colors">Crochet Human Hair</a>
                <a href="/shop?category=bundles" class="text-white/75 hover:text-tertiary-fixed transition-colors">Raw Virgin Bundles</a>
                <a href="/shop?category=hd-lace" class="text-white/75 hover:text-tertiary-fixed transition-colors">HD Lace Closures</a>
                <a href="/shop?category=frontals" class="text-white/75 hover:text-tertiary-fixed transition-colors">HD Lace Frontals</a>
                <a href="/shop?category=wigs" class="text-white/75 hover:text-tertiary-fixed transition-colors">Boutique Glueless Wigs</a>
                <a href="/shop?category=tape-ins" class="text-white/75 hover:text-tertiary-fixed transition-colors">Skin-Weft Tape-Ins</a>
                <a href="/book" class="text-tertiary-fixed hover:underline font-semibold transition-colors">Book Appointment →</a>
              </div>

              <!-- Atelier & Care -->
              <div class="lg:col-span-3 flex flex-col gap-2.5 text-xs">
                <h4 class="font-bold uppercase tracking-[0.18em] text-tertiary-fixed text-[11px] mb-1">Atelier &amp; Care</h4>
                <a href="/about" class="text-white/75 hover:text-tertiary-fixed transition-colors">Inside Our Boutique</a>
                <a href="/about#length-guide" class="text-white/75 hover:text-tertiary-fixed transition-colors">Bundle Length &amp; Care Guide</a>
                <a href="/contact" class="text-white/75 hover:text-tertiary-fixed transition-colors">WhatsApp Stylist Concierge</a>
                <a href="/bag" class="text-white/75 hover:text-tertiary-fixed transition-colors">Shopping Bag &amp; Checkout</a>
                <a href="/contact#faq" class="text-white/75 hover:text-tertiary-fixed transition-colors">Shipping, Returns &amp; FAQs</a>
                <a href="/sitemap" class="text-white/75 hover:text-tertiary-fixed transition-colors">Storefront Sitemap</a>
              </div>

              <!-- Direct Concierge -->
              <div class="lg:col-span-3 flex flex-col gap-3 text-xs">
                <h4 class="font-bold uppercase tracking-[0.18em] text-tertiary-fixed text-[11px] mb-1">Private Concierge</h4>
                <a href="${window.KENLUXE_BRAND.phoneHref}" class="flex items-center gap-2 text-white/80 hover:text-tertiary-fixed transition-colors">
                  <span class="material-symbols-outlined text-[16px] text-tertiary-fixed">call</span>
                  <span>${window.KENLUXE_BRAND.phoneDisplay}</span>
                </a>
                <a href="mailto:${window.KENLUXE_BRAND.email}" class="flex items-center gap-2 text-white/80 hover:text-tertiary-fixed transition-colors">
                  <span class="material-symbols-outlined text-[16px] text-tertiary-fixed">mail</span>
                  <span>${window.KENLUXE_BRAND.email}</span>
                </a>
                <div class="flex items-start gap-2 text-white/65">
                  <span class="material-symbols-outlined text-[16px] text-tertiary-fixed mt-0.5">location_on</span>
                  <span>${window.KENLUXE_BRAND.address || window.KENLUXE_BRAND.location}<br/>${window.KENLUXE_BRAND.hours}</span>
                </div>
                <button type="button" onclick="KenLuxe.openWhatsApp('Hello KenLuxe Concierge, I would like assistance choosing my luxury hair.')" class="mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-tertiary-container text-on-tertiary-container font-bold text-[11px] uppercase tracking-wider hover:brightness-105 transition-all w-fit">
                  <span class="material-symbols-outlined text-[16px]">chat</span>
                  <span>WhatsApp Stylist</span>
                </button>
              </div>
            </div>

            <div class="kl-mobile-footer-pad pt-6 pb-8 lg:pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
              <p>© 2026 ${window.KENLUXE_BRAND.name}. All Rights Reserved.</p>
              <div class="flex items-center gap-4">
                <a href="/contact#faq" class="hover:text-tertiary-fixed transition-colors">Privacy Policy</a>
                <span>•</span>
                <a href="/contact#faq" class="hover:text-tertiary-fixed transition-colors">Terms of Service</a>
                <span>•</span>
                <a href="/about" class="hover:text-tertiary-fixed transition-colors">100% Virgin Guarantee</a>
                <span>•</span>
                <a href="/sitemap" class="hover:text-tertiary-fixed transition-colors">Sitemap</a>
                <span>•</span>
                <a href="/admin" class="inline-flex items-center gap-1 text-tertiary-fixed/80 hover:text-tertiary-fixed font-semibold transition-colors">
                  <span class="material-symbols-outlined text-[13px]">admin_panel_settings</span>
                  <span>Admin Portal</span>
                </a>
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    if (mobileNavSlot) {
      const mLink = (href, icon, label, key, isBag = false) => {
        const active = activePage === key;
        return `
          <a href="${href}" class="relative flex flex-col items-center justify-center gap-0.5 w-16 h-14 transition-colors ${
            active ? "text-primary font-semibold" : "text-on-surface-variant hover:text-primary"
          }">
            <span class="material-symbols-outlined text-[22px] ${active ? "icon-filled" : ""}">${icon}</span>
            ${isBag ? `<span data-cart-count class="absolute top-1.5 right-3 min-w-[15px] h-[15px] px-0.5 bg-tertiary text-on-tertiary text-[9px] font-bold rounded-full flex items-center justify-center">0</span>` : ""}
            <span class="text-[10px] tracking-tight">${label}</span>
          </a>
        `;
      };
      mobileNavSlot.innerHTML = `
        <nav aria-label="Mobile Navigation" class="lg:hidden fixed bottom-0 inset-x-0 z-40 pb-safe bg-surface/95 backdrop-blur-xl border-t border-outline-variant/30 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
          <div class="flex items-center justify-around h-16 px-1">
            ${mLink("/", "home", "Home", "home")}
            ${mLink("/shop", "storefront", "Shop", "shop")}
            ${mLink("/book", "calendar_month", "Book", "book")}
            ${mLink("/contact", "support_agent", "Concierge", "contact")}
            ${mLink("/bag", "shopping_bag", "Bag", "bag", true)}
          </div>
        </nav>
      `;
    }

    injectGlobalOverlays();
    updateAllCartBadges();
    syncWishlistButtons();
    initScrollMotionEngine();
  }

  // --- Shared Scroll-Reveal & Progress Indicator Engine ---
  let klObserver = null;
  function initScrollMotionEngine() {
    if (!document.getElementById("kl-scroll-progress")) {
      const bar = document.createElement("div");
      bar.id = "kl-scroll-progress";
      document.body.appendChild(bar);
      const updateBar = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
        bar.style.width = `${pct.toFixed(1)}%`;
      };
      window.addEventListener("scroll", updateBar, { passive: true });
      updateBar();
    }

    if ("IntersectionObserver" in window) {
      if (!klObserver) {
        klObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                klObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
        );
      }
      refreshReveals();
    } else {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-revealed"));
    }
  }

  function refreshReveals() {
    document.querySelectorAll("[data-reveal]:not(.is-revealed)").forEach((el) => {
      const delay = el.getAttribute("data-delay");
      if (delay) el.style.transitionDelay = `${delay}ms`;
      if (klObserver) {
        klObserver.observe(el);
      } else {
        el.classList.add("is-revealed");
      }
    });
  }

  function openImageLightbox(src, caption = "") {
    let lb = document.getElementById("kl-global-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "kl-global-lightbox";
      lb.className = "fixed inset-0 z-[95] hidden items-center justify-center p-4 bg-obsidian/90 backdrop-blur-md";
      lb.onclick = closeImageLightbox;
      lb.innerHTML = `
        <div class="relative max-w-4xl w-full" onclick="event.stopPropagation()">
          <button type="button" onclick="KenLuxe.closeImageLightbox()" aria-label="Close Zoom Preview" class="absolute -top-11 right-0 w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors">
            <span class="material-symbols-outlined text-[20px]">close</span>
          </button>
          <img id="kl-lb-img" src="" alt="KenLuxe Zoom Preview" class="w-full max-h-[82vh] object-contain rounded-2xl shadow-2xl bg-black/30" />
          <p id="kl-lb-cap" class="text-center text-xs sm:text-sm text-tertiary-fixed font-medium mt-3"></p>
        </div>
      `;
      document.body.appendChild(lb);
    }
    document.getElementById("kl-lb-img").src = src;
    document.getElementById("kl-lb-cap").textContent = caption;
    lb.classList.remove("hidden");
    lb.classList.add("flex");
  }

  function closeImageLightbox() {
    const lb = document.getElementById("kl-global-lightbox");
    if (!lb) return;
    lb.classList.add("hidden");
    lb.classList.remove("flex");
  }

  // --- Dispatch Client Orders, Bookings & Inquiries to Owner Gmail & Customer ---
  async function sendEmailNotification(subject, fields = {}, options = {}) {
    const targetEmail = (window.KENLUXE_BRAND && (window.KENLUXE_BRAND.orderEmail || window.KENLUXE_BRAND.email)) || "kenluxehair@gmail.com";
    const lines = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n");
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
    const customerEmail = typeof options.customerEmail === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(options.customerEmail.trim())
      ? options.customerEmail.trim()
      : "";

    try {
      const payload = {
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...fields
      };
      if (customerEmail) {
        payload.email = customerEmail;
        payload._replyto = customerEmail;
      }
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === "true" || data.success === true || !data.message || String(data.message).toLowerCase().includes("success") || String(data.message).toLowerCase().includes("activate"));
      return {
        ok,
        targetEmail,
        mailtoUrl,
        needsActivation: Boolean(data.message && String(data.message).toLowerCase().includes("activate")),
        serverMessage: data.message || ""
      };
    } catch (err) {
      return {
        ok: false,
        targetEmail,
        mailtoUrl,
        needsActivation: false,
        serverMessage: err?.message || "Network unavailable"
      };
    }
  }

  async function dispatchOrderEmails({ kind = "order", orderNumber = "", customerName = "", customerEmail = "", subject = "", fields = {}, stripeSessionId = "" } = {}) {
    const dedupeKey = stripeSessionId ? `kenluxe_emailed_${stripeSessionId}` : "";
    try {
      if (dedupeKey && sessionStorage.getItem(dedupeKey)) {
        return { ok: true, alreadySent: true, customerSent: true, needsActivation: false };
      }
    } catch {}

    const targetEmail = (window.KENLUXE_BRAND && (window.KENLUXE_BRAND.orderEmail || window.KENLUXE_BRAND.email)) || "kenluxehair@gmail.com";
    const lines = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n");
    const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;

    let apiData = null;
    try {
      const apiRes = await fetch("/api/send-order-emails", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, orderNumber, customerName, customerEmail, fields })
      });
      if (apiRes.ok) apiData = await apiRes.json().catch(() => null);
    } catch {}

    if (apiData && apiData.configured && apiData.ownerSent) {
      try { if (dedupeKey) sessionStorage.setItem(dedupeKey, "1"); } catch {}
      return {
        ok: true,
        provider: "resend",
        ownerSent: true,
        customerSent: Boolean(apiData.customerSent),
        needsActivation: false,
        mailtoUrl
      };
    }

    const fallback = await sendEmailNotification(subject, fields, { customerEmail });
    try { if (dedupeKey && fallback.ok) sessionStorage.setItem(dedupeKey, "1"); } catch {}
    return {
      ...fallback,
      provider: "formsubmit+stripe",
      ownerSent: fallback.ok,
      customerSent: Boolean(stripeSessionId && customerEmail && customerEmail !== "Not provided")
    };
  }

  function injectGlobalOverlays() {
    if (document.getElementById("kl-overlays")) return;
    const container = document.createElement("div");
    container.id = "kl-overlays";
    container.innerHTML = `
      <!-- Mobile Slide-Over Navigation Drawer -->
      <div id="kl-mobile-menu" class="fixed inset-0 z-[70] hidden">
        <div onclick="KenLuxe.closeMobileMenu()" class="absolute inset-0 bg-obsidian/60 backdrop-blur-sm"></div>
        <aside class="relative w-[300px] max-w-[85vw] h-full bg-surface flex flex-col shadow-2xl overflow-y-auto">
          <div class="bg-obsidian p-5 flex items-center justify-between">
            <img src="assets/images/kenluxe-logo.jpg" alt="KenLuxe" class="h-12 w-auto object-contain logo-blend-dark" />
            <button type="button" onclick="KenLuxe.closeMobileMenu()" class="w-9 h-9 rounded-full bg-white/10 text-white flex items-center justify-center">
              <span class="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
          <nav class="p-5 flex flex-col gap-1">
            <a href="/" class="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-surface-container font-semibold text-sm text-on-surface">
              <span>Home</span><span class="material-symbols-outlined text-[18px] text-outline">chevron_right</span>
            </a>
            <a href="/book" class="flex items-center justify-between py-3 px-3 rounded-xl bg-tertiary-fixed/40 hover:bg-tertiary-fixed/70 font-bold text-sm text-on-tertiary-fixed">
              <span class="flex items-center gap-2"><span class="material-symbols-outlined text-[18px]">calendar_month</span> Book Appointment</span>
              <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
            <a href="/shop" class="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-surface-container font-semibold text-sm text-on-surface">
              <span>Shop All Extensions</span><span class="material-symbols-outlined text-[18px] text-outline">chevron_right</span>
            </a>
            <a href="/shop?category=crochet" class="flex items-center justify-between py-2.5 pl-6 pr-3 rounded-xl hover:bg-surface-container text-xs font-semibold text-tertiary">
              <span>New: Crochet Human Hair</span><span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
            <a href="/shop?category=bundles" class="flex items-center justify-between py-2.5 pl-6 pr-3 rounded-xl hover:bg-surface-container text-xs font-medium text-on-surface-variant">
              <span>Raw Virgin Bundles</span><span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
            <a href="/shop?category=wigs" class="flex items-center justify-between py-2.5 pl-6 pr-3 rounded-xl hover:bg-surface-container text-xs font-medium text-on-surface-variant">
              <span>Boutique Ready-to-Wear Wigs</span><span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
            <a href="/shop?category=hd-lace" class="flex items-center justify-between py-2.5 pl-6 pr-3 rounded-xl hover:bg-surface-container text-xs font-medium text-on-surface-variant">
              <span>HD Lace Closures &amp; Frontals</span><span class="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
            <a href="/about" class="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-surface-container font-semibold text-sm text-on-surface">
              <span>Inside Our Boutique</span><span class="material-symbols-outlined text-[18px] text-outline">chevron_right</span>
            </a>
            <a href="/contact" class="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-surface-container font-semibold text-sm text-on-surface">
              <span>VIP WhatsApp Concierge</span><span class="material-symbols-outlined text-[18px] text-outline">chevron_right</span>
            </a>
            <a href="/bag" class="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-surface-container font-semibold text-sm text-on-surface">
              <span>Shopping Bag &amp; Checkout</span><span class="material-symbols-outlined text-[18px] text-outline">chevron_right</span>
            </a>
          </nav>
          <div class="mt-auto p-5 bg-surface-container-low border-t border-outline-variant/30 space-y-3">
            <button type="button" onclick="KenLuxe.openWhatsApp('Hello KenLuxe, I need help picking my hair!')" class="w-full py-3 px-4 rounded-xl bg-primary text-on-primary text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm">
              <span class="material-symbols-outlined text-[18px] text-tertiary-fixed">chat</span>
              <span>Chat With Stylist</span>
            </button>
            <p class="text-[11px] text-center text-on-surface-variant">${window.KENLUXE_BRAND.phoneDisplay} • Owings Mills, MD 21117</p>
          </div>
        </aside>
      </div>

      <!-- Slide-Over Quick Shopping Bag Drawer -->
      <div id="kl-cart-drawer" class="fixed inset-0 z-[75] hidden">
        <div onclick="KenLuxe.closeCartDrawer()" class="absolute inset-0 bg-obsidian/60 backdrop-blur-sm"></div>
        <aside class="kl-drawer-panel absolute right-0 top-0 bottom-0 w-full max-w-md bg-surface flex flex-col shadow-2xl">
          <div class="px-4 sm:px-5 py-3.5 bg-surface-container-lowest border-b border-outline-variant/30 flex items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-bold text-on-surface">Your Luxury Bag</h3>
              <p id="kl-drawer-sub" class="text-[11px] text-on-surface-variant">0 Hand-Selected Pieces</p>
            </div>
            <div class="flex items-center gap-2">
              <button id="kl-drawer-clear-btn" type="button" onclick="KenLuxe.clearCart(true)" class="hidden px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-error bg-error/10 hover:bg-error/15 transition-colors">Clear All</button>
              <button type="button" onclick="KenLuxe.closeCartDrawer()" aria-label="Close Bag" class="kl-touch-btn rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high">
                <span class="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
          </div>
          <!-- Free Shipping Bar -->
          <div id="kl-drawer-shipping" class="px-4 sm:px-5 py-2.5 bg-surface-container-high border-b border-outline-variant/20"></div>
          <!-- Cart Items -->
          <div id="kl-drawer-items" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3"></div>
          <!-- Footer CTA -->
          <div id="kl-drawer-footer" class="p-4 sm:p-5 bg-surface-container-lowest border-t border-outline-variant/30 space-y-2.5"></div>
        </aside>
      </div>

      <!-- Global Live Search Modal -->
      <div id="kl-search-modal" class="fixed inset-0 z-[80] hidden items-start justify-center pt-16 sm:pt-24 px-4">
        <div onclick="KenLuxe.closeSearchModal()" class="absolute inset-0 bg-obsidian/65 backdrop-blur-sm"></div>
        <div class="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden border border-outline-variant/40">
          <div class="p-4 border-b border-outline-variant/30 flex items-center gap-3">
            <span class="material-symbols-outlined text-primary text-[22px]">search</span>
            <input id="kl-global-search-input" type="search" placeholder="Search Raw Straight, Body Wave, Bob Wigs, HD Lace..." class="flex-1 bg-transparent text-sm text-on-surface placeholder:text-outline focus:outline-none" />
            <button type="button" onclick="KenLuxe.closeSearchModal()" class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface">
              <span class="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
          <div id="kl-global-search-results" class="max-h-[60vh] overflow-y-auto p-4 grid grid-cols-1 sm:grid-cols-2 gap-3"></div>
        </div>
      </div>

      <!-- Account / Wishlist / Order History Modal -->
      <div id="kl-account-modal" class="fixed inset-0 z-[80] hidden items-center justify-center p-4">
        <div onclick="KenLuxe.closeAccountModal()" class="absolute inset-0 bg-obsidian/65 backdrop-blur-sm"></div>
        <div class="relative w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
          <div class="bg-obsidian px-6 py-5 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-tertiary-container text-obsidian font-bold flex items-center justify-center text-sm">VIP</div>
              <div>
                <h3 class="text-sm font-bold text-white">KenLuxe Beauty Circle</h3>
                <p class="text-[11px] text-tertiary-fixed">Wishlist • Orders • Private Perks</p>
              </div>
            </div>
            <button type="button" onclick="KenLuxe.closeAccountModal()" class="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center">
              <span class="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
          <div class="flex border-b border-outline-variant/30 px-4 pt-2 gap-4 bg-surface-container-low">
            <button type="button" onclick="KenLuxe.switchAccountTab('wishlist')" id="acc-tab-wishlist" class="pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 border-primary text-primary">Saved Wishlist</button>
            <button type="button" onclick="KenLuxe.switchAccountTab('orders')" id="acc-tab-orders" class="pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 border-transparent text-on-surface-variant">Order History</button>
            <button type="button" onclick="KenLuxe.switchAccountTab('perks')" id="acc-tab-perks" class="pb-2.5 text-xs font-bold uppercase tracking-wider border-b-2 border-transparent text-on-surface-variant">VIP Codes</button>
          </div>
          <div id="kl-account-body" class="p-5 overflow-y-auto flex-1"></div>
        </div>
      </div>

      <!-- Floating Global WhatsApp Quick Contact Button -->
      <button
        id="kl-whatsapp-float"
        type="button"
        onclick="KenLuxe.openWhatsApp('Hello KenLuxe Hair Extensions! I\'m browsing your website and would love help choosing my hair.')"
        aria-label="Chat with KenLuxe on WhatsApp"
        class="fixed bottom-[74px] lg:bottom-5 right-4 lg:right-5 z-[60] group flex items-center gap-2.5 rounded-full bg-obsidian/95 backdrop-blur-md text-white pl-1.5 pr-1.5 lg:pr-4 py-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.28)] border border-tertiary-container/45 hover:border-tertiary-fixed hover:scale-105 active:scale-95 transition-all duration-300 text-left"
      >
        <span class="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366] text-white shadow-md shrink-0">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-35"></span>
          <svg viewBox="0 0 32 32" class="relative w-6 h-6 fill-current" aria-hidden="true">
            <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.67-1.75a12.75 12.75 0 0 0 6.23 1.62h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.002 3.2zm0 23.4h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.58 10.58 0 0 1-1.63-5.67c0-5.85 4.76-10.61 10.61-10.61 2.83 0 5.5 1.1 7.5 3.1a10.54 10.54 0 0 1 3.1 7.51c0 5.85-4.76 10.6-10.62 10.6zm5.82-7.95c-.32-.16-1.88-.93-2.18-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.44 5.45 4.82.76.33 1.36.53 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z"/>
          </svg>
        </span>
        <span class="hidden lg:flex flex-col leading-tight pr-0.5">
          <span class="text-[10px] font-bold uppercase tracking-widest text-tertiary-fixed flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-[#25D366]"></span> Online Now
          </span>
          <span class="text-xs font-bold text-white">Chat on WhatsApp</span>
        </span>
      </button>
    `;
    document.body.appendChild(container);

    // Search typing listener
    const searchInput = document.getElementById("kl-global-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => renderGlobalSearchResults(searchInput.value));
    }
    renderCartDrawer();
  }

  function renderCartDrawer() {
    const itemsEl = document.getElementById("kl-drawer-items");
    const subEl = document.getElementById("kl-drawer-sub");
    const shipEl = document.getElementById("kl-drawer-shipping");
    const footEl = document.getElementById("kl-drawer-footer");
    if (!itemsEl) return;

    const cart = getCart();
    const count = getCartCount();
    const subtotal = getCartSubtotal();
    const threshold = window.KENLUXE_BRAND.freeShippingThreshold;
    const remaining = Math.max(0, threshold - subtotal);
    const pct = Math.min(100, Math.round((subtotal / threshold) * 100));
    const clearBtn = document.getElementById("kl-drawer-clear-btn");
    if (clearBtn) {
      if (cart.length > 0) clearBtn.classList.remove("hidden");
      else clearBtn.classList.add("hidden");
    }

    subEl.textContent = `${count} Hand-Selected Luxury ${count === 1 ? "Piece" : "Pieces"}`;
    shipEl.innerHTML = `
      <div class="flex items-center justify-between text-xs mb-1.5">
        <span class="font-medium text-on-surface flex items-center gap-1.5">
          <span class="material-symbols-outlined text-[16px] text-tertiary">local_shipping</span>
          ${remaining > 0 ? `Add <strong class="text-tertiary">${formatMoney(remaining)}</strong> for Free Luxury Shipping!` : `<strong class="text-primary">Unlocked: Free Luxury Shipping!</strong>`}
        </span>
        <span class="text-[11px] font-bold text-tertiary">${pct}%</span>
      </div>
      <div class="w-full h-1.5 rounded-full bg-surface-container-highest overflow-hidden">
        <div class="h-full rounded-full bg-gradient-to-r from-tertiary via-tertiary-container to-tertiary-fixed-dim transition-all duration-500" style="width:${pct}%"></div>
      </div>
    `;

    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="py-12 text-center flex flex-col items-center gap-3">
          <div class="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-primary">
            <span class="material-symbols-outlined text-[30px]">shopping_bag</span>
          </div>
          <h4 class="text-sm font-bold text-on-surface">Your luxury bag is empty</h4>
          <p class="text-xs text-on-surface-variant max-w-xs">Explore 100% raw virgin bundles, Swiss HD lace frontals, and boutique ready-to-wear wigs.</p>
          <a href="/shop" class="mt-2 px-6 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-bold uppercase tracking-wider">Explore Collection</a>
        </div>
      `;
      footEl.innerHTML = `
        <a href="/shop" class="w-full py-3.5 rounded-xl bg-on-surface text-surface text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
          <span>Continue Shopping</span>
          <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
        </a>
      `;
      return;
    }

    itemsEl.innerHTML = cart
      .map(
        (item) => `
        <div class="flex gap-3 p-3 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/25">
          <a href="/product?id=${encodeURIComponent(item.productId)}" class="w-20 h-24 rounded-lg overflow-hidden bg-surface-container shrink-0">
            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />
          </a>
          <div class="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <div class="flex items-start justify-between gap-2">
                <a href="/product?id=${encodeURIComponent(item.productId)}" class="text-xs font-bold text-on-surface hover:text-primary line-clamp-2 leading-snug">${item.name}</a>
                <button type="button" onclick="KenLuxe.removeCartItem('${item.cartKey.replace(/'/g, "\\'")}')" aria-label="Remove ${item.name}" class="inline-flex items-center gap-0.5 px-2 py-1 rounded-md bg-surface-container hover:bg-error/10 text-on-surface-variant hover:text-error text-[10px] font-bold shrink-0 transition-colors">
                  <span class="material-symbols-outlined text-[14px]">delete_outline</span>
                  <span>Remove</span>
                </button>
              </div>
              <p class="text-[11px] text-on-surface-variant mt-1">${item.length} • ${item.texture}</p>
            </div>
            <div class="flex items-center justify-between pt-2">
              <span class="text-xs font-bold text-primary">${formatMoney(item.price * item.qty)}</span>
              <div class="flex items-center rounded-xl bg-surface-container px-1 py-0.5 gap-1.5">
                <button type="button" onclick="KenLuxe.updateCartQty('${item.cartKey.replace(/'/g, "\\'")}', -1)" aria-label="${item.qty === 1 ? "Remove item" : "Decrease quantity"}" class="kl-touch-btn flex items-center justify-center text-xs font-bold rounded-lg active:scale-90">${item.qty === 1 ? '<span class="material-symbols-outlined text-[15px] text-error">delete</span>' : "−"}</button>
                <span class="text-xs font-bold min-w-[18px] text-center">${item.qty}</span>
                <button type="button" onclick="KenLuxe.updateCartQty('${item.cartKey.replace(/'/g, "\\'")}', 1)" aria-label="Increase quantity" class="kl-touch-btn flex items-center justify-center text-xs font-bold rounded-lg active:scale-90">+</button>
              </div>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    footEl.innerHTML = `
      <div class="flex items-center justify-between text-sm">
        <span class="font-semibold text-on-surface-variant">Subtotal</span>
        <span class="text-lg font-black text-primary">${formatMoney(subtotal)}</span>
      </div>
      <p class="text-[10px] text-on-surface-variant">Includes signature KenLuxe satin dust bag. Promo codes &amp; shipping calculated at checkout.</p>
      <div class="grid grid-cols-1 gap-2">
        <a href="/bag" class="w-full py-3.5 rounded-xl bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md transition-colors">
          <span class="material-symbols-outlined text-[17px]">lock</span>
          <span>Checkout — ${formatMoney(subtotal)}</span>
        </a>
        <button type="button" onclick="KenLuxe.openWhatsApp('Hello KenLuxe! I would like to order from my bag (' + KenLuxe.getCartCount() + ' items, ' + KenLuxe.formatMoney(KenLuxe.getCartSubtotal()) + ').')" class="w-full py-2.5 rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors">
          <span class="material-symbols-outlined text-[16px] text-tertiary">chat</span>
          <span>Order via WhatsApp Concierge</span>
        </button>
      </div>
    `;
  }

  function renderGlobalSearchResults(query = "") {
    const box = document.getElementById("kl-global-search-results");
    if (!box) return;
    const q = query.trim().toLowerCase();
    const list = (window.KENLUXE_PRODUCTS || []).filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.textureLabel.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }).slice(0, 8);

    if (list.length === 0) {
      box.innerHTML = `<div class="col-span-full py-8 text-center text-xs text-on-surface-variant">No matching hair pieces found for "<strong>${query}</strong>". Try "Straight", "Body Wave", "Bob Wig", or "HD Lace".</div>`;
      return;
    }

    box.innerHTML = list
      .map(
        (p) => `
        <a href="/product?id=${encodeURIComponent(p.id)}" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-surface-container transition-colors">
          <img src="${p.image}" alt="${p.name}" class="w-14 h-16 rounded-lg object-cover bg-surface-container shrink-0" />
          <div class="min-w-0">
            <p class="text-xs font-bold text-on-surface line-clamp-2">${p.name}</p>
            <p class="text-[11px] text-on-surface-variant mt-0.5">${p.lengthRange} • ${p.textureLabel}</p>
            <p class="text-xs font-bold text-primary mt-0.5">${formatMoney(p.price)}</p>
          </div>
        </a>
      `
      )
      .join("");
  }

  function renderAccountTab(tab) {
    const body = document.getElementById("kl-account-body");
    if (!body) return;

    ["wishlist", "orders", "perks"].forEach((t) => {
      const btn = document.getElementById(`acc-tab-${t}`);
      if (!btn) return;
      if (t === tab) {
        btn.classList.add("border-primary", "text-primary");
        btn.classList.remove("border-transparent", "text-on-surface-variant");
      } else {
        btn.classList.remove("border-primary", "text-primary");
        btn.classList.add("border-transparent", "text-on-surface-variant");
      }
    });

    if (tab === "wishlist") {
      const ids = getWishlist();
      if (ids.length === 0) {
        body.innerHTML = `
          <div class="py-8 text-center space-y-2">
            <span class="material-symbols-outlined text-[34px] text-outline">favorite_border</span>
            <p class="text-sm font-bold text-on-surface">No saved favorites yet</p>
            <p class="text-xs text-on-surface-variant">Tap the heart icon on any bundle, closure, or wig to save it here.</p>
          </div>
        `;
        return;
      }
      body.innerHTML = `<div class="space-y-3">${ids
        .map((id) => {
          const p = getProductById(id);
          return `
            <div class="flex items-center gap-3 p-2.5 rounded-xl bg-surface-container-low">
              <a href="/product?id=${encodeURIComponent(p.id)}" class="w-14 h-16 rounded-lg overflow-hidden shrink-0">
                <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />
              </a>
              <div class="flex-1 min-w-0">
                <a href="/product?id=${encodeURIComponent(p.id)}" class="text-xs font-bold text-on-surface line-clamp-1 hover:text-primary">${p.name}</a>
                <p class="text-xs font-bold text-primary mt-0.5">${formatMoney(p.price)}</p>
              </div>
              <button type="button" onclick="KenLuxe.addToCart('${p.id}', {openDrawer:true}); KenLuxe.closeAccountModal();" class="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-[11px] font-bold">Add</button>
              <button type="button" onclick="KenLuxe.toggleWishlist('${p.id}'); KenLuxe.switchAccountTab('wishlist');" class="text-outline hover:text-error p-1"><span class="material-symbols-outlined text-[18px]">close</span></button>
            </div>
          `;
        })
        .join("")}</div>`;
    } else if (tab === "orders") {
      const orders = getOrders();
      if (orders.length === 0) {
        body.innerHTML = `
          <div class="py-8 text-center space-y-2">
            <span class="material-symbols-outlined text-[34px] text-outline">inventory_2</span>
            <p class="text-sm font-bold text-on-surface">No recent orders yet</p>
            <p class="text-xs text-on-surface-variant">Completed checkouts from your bag will appear right here with your tracking code.</p>
          </div>
        `;
        return;
      }
      body.innerHTML = `<div class="space-y-3">${orders
        .map(
          (o) => `
          <div class="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/30 space-y-1.5">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-primary">${o.orderNumber}</span>
              <span class="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold">${o.status}</span>
            </div>
            <p class="text-[11px] text-on-surface-variant">${o.date} • ${o.itemCount} pieces • ${o.paymentMethod}</p>
            <p class="text-xs font-bold text-on-surface">Total Paid: ${formatMoney(o.total)}</p>
          </div>
        `
        )
        .join("")}</div>`;
    } else {
      body.innerHTML = `
        <div class="space-y-3">
          <div class="p-4 rounded-xl bg-obsidian text-white space-y-1">
            <span class="text-[10px] uppercase tracking-widest text-tertiary-fixed font-bold">Active VIP Vouchers</span>
            <p class="text-xs text-white/75">Copy any code below to apply at checkout in your Shopping Bag:</p>
          </div>
          ${Object.entries(window.KENLUXE_PROMOS)
            .map(
              ([code, info]) => `
              <div class="p-3.5 rounded-xl bg-surface-container-low flex items-center justify-between gap-3">
                <div>
                  <span class="font-mono text-sm font-bold text-primary">${code}</span>
                  <p class="text-[11px] text-on-surface-variant">${info.label}</p>
                </div>
                <button type="button" onclick="navigator.clipboard?.writeText('${code}'); KenLuxe.showToast('Copied code ${code}!');" class="px-3 py-1.5 rounded-lg bg-tertiary text-on-tertiary text-[11px] font-bold uppercase tracking-wider">Copy</button>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    }
  }

  // --- Reusable Product Card Builder ---
  function buildProductCard(p, options = {}) {
    const wish = isWishlisted(p.id);
    const showQuickView = options.quickView !== false;
    return `
      <article class="luxe-card group flex flex-col bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/20 relative">
        <div class="relative w-full aspect-[4/5] bg-surface-container overflow-hidden">
          <a href="/product?id=${encodeURIComponent(p.id)}" class="block w-full h-full">
            <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          </a>
          ${
            p.badge
              ? `<span class="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-sm ${p.badgeColor || "bg-on-surface text-surface"}">${p.badge}</span>`
              : ""
          }
          <button type="button" data-wishlist-id="${p.id}" onclick="event.preventDefault(); KenLuxe.toggleWishlist('${p.id}')" aria-label="Save to Wishlist" class="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-md flex items-center justify-center text-on-surface hover:text-error shadow-sm transition-colors">
            <span class="material-symbols-outlined text-[17px] ${wish ? "icon-filled text-error" : ""}">${wish ? "favorite" : "favorite_border"}</span>
          </button>
          <div class="absolute bottom-2.5 left-2.5 bg-obsidian/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-white font-medium">
            ${p.lengthRange}
          </div>
        </div>
        <div class="p-3.5 flex flex-col flex-1 justify-between gap-2.5">
          <div>
            <div class="flex items-center justify-between gap-1 text-[11px]">
              <div class="flex items-center gap-0.5 text-tertiary">
                <span class="material-symbols-outlined text-[13px] icon-filled">star</span>
                <span class="font-bold text-on-surface">${p.rating.toFixed(1)}</span>
                <span class="text-on-surface-variant text-[10px]">(${p.reviews})</span>
              </div>
              <span class="text-[9px] font-semibold uppercase tracking-wide text-tertiary">${p.metaNote || p.tag}</span>
            </div>
            <a href="/product?id=${encodeURIComponent(p.id)}" class="block mt-1">
              <h3 class="text-xs sm:text-[13px] font-bold text-on-surface group-hover:text-primary transition-colors leading-snug line-clamp-2">${p.shortName || p.name}</h3>
            </a>
            <div class="flex items-baseline gap-2 mt-1.5">
              <span class="text-sm font-extrabold text-primary">${formatMoney(p.price)}</span>
              ${p.compareAtPrice ? `<span class="text-[11px] line-through text-outline">${formatMoney(p.compareAtPrice)}</span>` : ""}
            </div>
          </div>
          <div data-card-actions="${p.id}" data-quick-view="${showQuickView}" class="pt-1">
            ${buildCardActionHtml(p.id, showQuickView, getProductCartQty(p.id))}
          </div>
        </div>
      </article>
    `;
  }

  // --- Export Public API ---
  window.KenLuxe = {
    renderSharedChrome,
    getCart,
    saveCart,
    addToCart,
    updateCartQty,
    removeCartItem,
    clearCart,
    stepProductCart,
    getCartCount,
    getCartSubtotal,
    getWishlist,
    toggleWishlist,
    isWishlisted,
    getOrders,
    saveOrder,
    getProductById,
    formatMoney,
    getWhatsAppUrl,
    openWhatsApp,
    showToast,
    buildProductCard,
    refreshReveals,
    openImageLightbox,
    closeImageLightbox,
    sendEmailNotification,
    dispatchOrderEmails,
    openMobileMenu: () => document.getElementById("kl-mobile-menu")?.classList.remove("hidden"),
    closeMobileMenu: () => document.getElementById("kl-mobile-menu")?.classList.add("hidden"),
    openCartDrawer: () => {
      renderCartDrawer();
      document.getElementById("kl-cart-drawer")?.classList.remove("hidden");
    },
    closeCartDrawer: () => document.getElementById("kl-cart-drawer")?.classList.add("hidden"),
    openSearchModal: () => {
      const m = document.getElementById("kl-search-modal");
      if (!m) return;
      m.classList.remove("hidden");
      m.classList.add("flex");
      renderGlobalSearchResults("");
      setTimeout(() => document.getElementById("kl-global-search-input")?.focus(), 80);
    },
    closeSearchModal: () => {
      const m = document.getElementById("kl-search-modal");
      if (!m) return;
      m.classList.add("hidden");
      m.classList.remove("flex");
    },
    openAccountModal: (tab = "wishlist") => {
      const m = document.getElementById("kl-account-modal");
      if (!m) return;
      m.classList.remove("hidden");
      m.classList.add("flex");
      renderAccountTab(tab);
    },
    closeAccountModal: () => {
      const m = document.getElementById("kl-account-modal");
      if (!m) return;
      m.classList.add("hidden");
      m.classList.remove("flex");
    },
    switchAccountTab: renderAccountTab
  };
})();
