let currentProduct = null;
    let selectedLengthObj = null;
    let selectedTexture = "";
    let qty = 1;
    let addonPrice = 0;

    document.addEventListener("DOMContentLoaded", () => {
      KenLuxe.renderSharedChrome("shop");

      const params = new URLSearchParams(window.location.search);
      const id = params.get("id") || "signature-body-wave-bundles";
      currentProduct = KenLuxe.getProductById(id);

      document.title = `${currentProduct.name} | KenLuxe Hair Extensions`;
      // Dynamic canonical, OG & Product + BreadcrumbList JSON-LD Structured Data
      const canonUrl = `https://www.kenluxehair.com/product?id=${encodeURIComponent(currentProduct.id)}`;
      const canonEl = document.querySelector('link[rel="canonical"]');
      if (canonEl) canonEl.href = canonUrl;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && currentProduct.description) metaDesc.setAttribute("content", currentProduct.description.slice(0, 158));
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", `${currentProduct.name} — KenLuxe Hair Extensions`);
      const ogImg = document.querySelector('meta[property="og:image"]');
      if (ogImg) ogImg.setAttribute("content", `https://www.kenluxehair.com/${currentProduct.image}`);

      const prices = (currentProduct.lengths || [{ price: currentProduct.price }]).map((l) => Number(l.price));
      const lowPrice = Math.min(...prices);
      const highPrice = Math.max(...prices);
      const schemaScript = document.createElement("script");
      schemaScript.type = "application/ld+json";
      schemaScript.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kenluxehair.com/" },
              { "@type": "ListItem", "position": 2, "name": "Shop Collection", "item": "https://www.kenluxehair.com/shop" },
              { "@type": "ListItem", "position": 3, "name": currentProduct.shortName || currentProduct.name, "item": canonUrl }
            ]
          },
          {
            "@type": "Product",
            "sku": currentProduct.id,
            "name": currentProduct.name,
            "image": [`https://www.kenluxehair.com/${currentProduct.image}`],
            "description": currentProduct.description,
            "brand": { "@type": "Brand", "name": "KenLuxe Hair Extensions" },
            "offers": {
              "@type": "AggregateOffer",
              "url": canonUrl,
              "priceCurrency": "USD",
              "lowPrice": lowPrice,
              "highPrice": highPrice,
              "offerCount": prices.length,
              "availability": "https://schema.org/InStock",
              "itemCondition": "https://schema.org/NewCondition"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": currentProduct.rating,
              "reviewCount": currentProduct.reviews
            }
          }
        ]
      });
      document.head.appendChild(schemaScript);
      document.getElementById("pdp-breadcrumb-name").textContent = currentProduct.shortName || currentProduct.name;
      document.getElementById("pdp-title").textContent = currentProduct.name;
      document.getElementById("pdp-rating").textContent = currentProduct.rating.toFixed(1);
      document.getElementById("pdp-reviews-count").textContent = `(${currentProduct.reviews} verified reviews)`;
      document.getElementById("pdp-tag").textContent = currentProduct.tag || "HD Ultra Weft";
      document.getElementById("pdp-desc").textContent = currentProduct.description;
      document.getElementById("pdp-longevity").textContent = currentProduct.longevity;

      const badgeEl = document.getElementById("pdp-badge");
      if (currentProduct.badge) {
        badgeEl.textContent = currentProduct.badge;
      } else {
        badgeEl.classList.add("hidden");
      }

      if (currentProduct.compareAtPrice) {
        const cmp = document.getElementById("pdp-compare-price");
        cmp.textContent = KenLuxe.formatMoney(currentProduct.compareAtPrice);
        cmp.classList.remove("hidden");
      }

      // Hide closure upsell if user is already viewing a closure or wig
      if (currentProduct.category === "hd-lace" || currentProduct.category === "wigs") {
        document.getElementById("closure-upsell-box")?.classList.add("hidden");
      }

      // Wishlist button setup
      const wishBtn = document.getElementById("pdp-wishlist-btn");
      wishBtn.setAttribute("data-wishlist-id", currentProduct.id);
      wishBtn.addEventListener("click", () => KenLuxe.toggleWishlist(currentProduct.id));
      if (KenLuxe.isWishlisted(currentProduct.id)) {
        const icon = wishBtn.querySelector(".material-symbols-outlined");
        icon.textContent = "favorite";
        icon.classList.add("icon-filled", "text-error");
      }

      document.getElementById("pdp-share-btn").addEventListener("click", () => {
        if (navigator.share) {
          navigator.share({ title: currentProduct.name, url: window.location.href }).catch(() => {});
        } else {
          navigator.clipboard?.writeText(window.location.href);
          KenLuxe.showToast("Product link copied to clipboard!");
        }
      });

      // Gallery
      const gallery = currentProduct.gallery && currentProduct.gallery.length ? currentProduct.gallery : [currentProduct.image];
      document.getElementById("main-product-img").src = gallery[0];
      const thumbStrip = document.getElementById("thumb-strip");
      thumbStrip.innerHTML = gallery
        .map(
          (src, idx) => `
          <button type="button" onclick="switchGalleryImage('${src}', this)" class="thumb-btn relative shrink-0 w-18 h-18 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-surface-container shadow-sm transition-all ${
            idx === 0 ? "ring-2 ring-primary opacity-100" : "opacity-65 hover:opacity-100"
          }">
            <img src="${src}" alt="${currentProduct.name} view ${idx + 1}" class="w-full h-full object-cover" />
          </button>
        `
        )
        .join("");

      // Textures
      const textures = currentProduct.texturesAvailable || [currentProduct.textureLabel];
      selectedTexture = textures[0];
      document.getElementById("selected-texture-name").textContent = selectedTexture;
      document.getElementById("texture-buttons").innerHTML = textures
        .map(
          (t, i) => `
          <button type="button" onclick="selectTexture('${t}', this)" class="texture-btn py-2.5 px-3 rounded-xl text-xs text-center transition-all ${
            i === 0
              ? "bg-primary-container text-on-primary-container font-bold shadow-sm"
              : "bg-surface-container text-on-surface hover:bg-surface-container-high font-medium"
          }">${t}</button>
        `
        )
        .join("");

      // Lengths (prefer product.defaultLength when present)
      const lengths = currentProduct.lengths || [{ size: currentProduct.defaultLength, desc: "Standard", price: currentProduct.price }];
      const matchedIdx = lengths.findIndex((l) => l.size === currentProduct.defaultLength);
      const defaultIdx = matchedIdx > -1 ? matchedIdx : Math.min(2, lengths.length - 1);
      selectedLengthObj = lengths[defaultIdx];
      document.getElementById("length-pills").innerHTML = lengths
        .map(
          (l, idx) => `
          <button type="button" onclick="selectLength(${idx}, this)" class="length-chip px-3.5 py-2 rounded-xl text-xs text-center transition-all ${
            idx === defaultIdx
              ? "bg-primary text-on-primary font-bold shadow-sm"
              : "bg-surface-container text-on-surface hover:bg-surface-container-high font-medium"
          }">
            <span class="block font-bold">${l.size}</span>
            <span class="text-[10px] ${idx === defaultIdx ? "text-primary-fixed-dim" : "text-on-surface-variant"}">$${l.price}</span>
          </button>
        `
        )
        .join("");

      // Specs
      const specs = currentProduct.specs || {};
      document.getElementById("pdp-specs-list").innerHTML = `
        <li class="flex justify-between py-1.5 border-b border-outline-variant/30"><span class="text-on-surface font-semibold">Weight / Density</span><span>${specs.weight || "100g ± 5g"}</span></li>
        <li class="flex justify-between py-1.5 border-b border-outline-variant/30"><span class="text-on-surface font-semibold">Construction</span><span>${specs.weft || "Double Machine Weft"}</span></li>
        <li class="flex justify-between py-1.5 border-b border-outline-variant/30"><span class="text-on-surface font-semibold">Natural Color</span><span>${specs.color || "Natural 1B"}</span></li>
        <li class="flex justify-between py-1.5"><span class="text-on-surface font-semibold">Quality Assurance</span><span>${specs.shedding || "Zero tangling"}</span></li>
      `;

      // Reviews
      renderReviews();

      // Related Products
      const related = window.KENLUXE_PRODUCTS.filter((p) => p.id !== currentProduct.id).slice(0, 4);
      document.getElementById("pdp-related-grid").innerHTML = related.map((p) => KenLuxe.buildProductCard(p, { quickView: false })).join("");

      recalculate();

      document.getElementById("reviewForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("rev-name").value.trim();
        const len = document.getElementById("rev-length").value.trim() || selectedLengthObj.size;
        const quote = document.getElementById("rev-text").value.trim();
        window.KENLUXE_REVIEWS.unshift({
          name,
          location: "Verified Client",
          product: len,
          rating: 5,
          avatar: "assets/images/review-1.jpg",
          quote,
          date: "Just now"
        });
        renderReviews();
        closeReviewModal();
        e.target.reset();
        KenLuxe.showToast("Thank you! Your review has been published.");
      });
    });

    function switchGalleryImage(src, btn) {
      const mainImg = document.getElementById("main-product-img");
      mainImg.style.opacity = "0.5";
      setTimeout(() => {
        mainImg.src = src;
        mainImg.style.opacity = "1";
      }, 120);
      document.querySelectorAll(".thumb-btn").forEach((b) => {
        b.classList.remove("ring-2", "ring-primary", "opacity-100");
        b.classList.add("opacity-65");
      });
      btn.classList.add("ring-2", "ring-primary", "opacity-100");
      btn.classList.remove("opacity-65");
    }

    function selectTexture(texture, btn) {
      selectedTexture = texture;
      document.getElementById("selected-texture-name").textContent = texture;
      document.querySelectorAll(".texture-btn").forEach((b) => {
        b.className = "texture-btn py-2.5 px-3 rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high font-medium text-xs text-center transition-all";
      });
      btn.className = "texture-btn py-2.5 px-3 rounded-xl bg-primary-container text-on-primary-container font-bold text-xs text-center shadow-sm transition-all";
      recalculate();
    }

    function selectLength(idx, btn) {
      selectedLengthObj = currentProduct.lengths[idx];
      document.querySelectorAll(".length-chip").forEach((el) => {
        el.className = "length-chip px-3.5 py-2 rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high text-xs font-medium text-center transition-all";
        const sp = el.querySelector("span:nth-child(2)");
        if (sp) sp.className = "text-[10px] text-on-surface-variant";
      });
      btn.className = "length-chip px-3.5 py-2 rounded-xl bg-primary text-on-primary font-bold text-xs text-center shadow-sm transition-all";
      const sp = btn.querySelector("span:nth-child(2)");
      if (sp) sp.className = "text-[10px] text-primary-fixed-dim";
      recalculate();
    }

    function changeQty(delta) {
      qty = Math.max(1, Math.min(10, qty + delta));
      document.getElementById("qty-val").textContent = qty;
      recalculate();
    }

    function toggleAddon() {
      addonPrice = document.getElementById("closure-addon").checked ? 130 : 0;
      recalculate();
    }

    function recalculate() {
      const unitPrice = selectedLengthObj.price;
      const total = unitPrice * qty + addonPrice;
      document.getElementById("selected-length-label").textContent = `${selectedLengthObj.size} (${selectedLengthObj.desc})`;
      document.getElementById("display-price").textContent = KenLuxe.formatMoney(unitPrice);
      document.getElementById("installment-price").textContent = KenLuxe.formatMoney(total / 4);
      document.getElementById("cta-label").textContent = `ADD TO BAG — ${KenLuxe.formatMoney(total)}`;
      document.getElementById("bottom-bar-price").textContent = KenLuxe.formatMoney(total);
      const waMsg = `Hello KenLuxe Concierge! I'm interested in ${currentProduct.name} (${selectedTexture}, ${selectedLengthObj.size}, Qty: ${qty}). Could you help me confirm the best match?`;
      const waBtn = document.getElementById("pdp-whatsapp-btn");
      if (waBtn) waBtn.onclick = () => KenLuxe.openWhatsApp(waMsg);
      const bookEl = document.getElementById("pdp-book-btn");
      if (bookEl) bookEl.href = `/book?hair=${encodeURIComponent(currentProduct.shortName || currentProduct.name)}`;
    }

    function handleAddToBag() {
      KenLuxe.addToCart(currentProduct.id, {
        length: selectedLengthObj.size,
        texture: selectedTexture,
        price: selectedLengthObj.price,
        qty,
        openDrawer: true
      });
      if (addonPrice > 0) {
        KenLuxe.addToCart("hd-lace-closure-5x5", {
          length: '18"',
          texture: selectedTexture,
          price: 130,
          qty: 1,
          openDrawer: true
        });
      }
    }

    function handleExpressBuy() {
      handleAddToBag();
      setTimeout(() => {
        window.location.href = "/bag";
      }, 250);
    }

    function renderReviews() {
      const wrap = document.getElementById("pdp-reviews-list");
      wrap.innerHTML = window.KENLUXE_REVIEWS.slice(0, 4)
        .map(
          (r) => `
          <div class="p-4 rounded-2xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 flex flex-col justify-between gap-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <img src="${r.avatar}" alt="${r.name}" class="w-9 h-9 rounded-full object-cover bg-surface-container" />
                <div>
                  <h3 class="text-xs font-bold text-on-surface">${r.name}</h3>
                  <span class="text-[10px] text-tertiary flex items-center gap-0.5 font-semibold">
                    <span class="material-symbols-outlined text-[12px]">verified</span> Verified Buyer • ${r.product}
                  </span>
                </div>
              </div>
              <div class="flex text-tertiary">
                ${'<span class="material-symbols-outlined text-[13px] icon-filled">star</span>'.repeat(r.rating)}
              </div>
            </div>
            <p class="text-xs text-on-surface-variant leading-relaxed">“${r.quote}”</p>
            <span class="text-[10px] text-outline self-end">${r.date}</span>
          </div>
        `
        )
        .join("");
    }

    function openReviewModal() {
      const m = document.getElementById("reviewModal");
      m.classList.remove("hidden");
      m.classList.add("flex");
    }
    function closeReviewModal() {
      const m = document.getElementById("reviewModal");
      m.classList.add("hidden");
      m.classList.remove("flex");
    }
