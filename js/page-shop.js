const state = {
      category: "all",
      texture: "all",
      search: "",
      sort: "featured",
      origins: [],
      maxPrice: 900,
      visibleCount: 12
    };

    document.addEventListener("DOMContentLoaded", () => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("category")) state.category = params.get("category");
      if (params.get("texture")) state.texture = params.get("texture");
      if (params.get("q")) {
        state.search = params.get("q").trim().toLowerCase();
        const si = document.getElementById("shop-search-input");
        if (si) si.value = params.get("q").trim();
        document.getElementById("shop-clear-search")?.classList.remove("hidden");
      }

      const activeNav = state.category === "wigs" ? "wigs" : state.category === "crochet" ? "crochet" : state.category === "hd-lace" ? "lace" : "shop";
      KenLuxe.renderSharedChrome(activeNav);

      // Sync UI controls with URL params
      syncCategoryChips();
      const texEl = document.getElementById("textureSelect");
      if (texEl) texEl.value = state.texture;

      // Listeners
      document.querySelectorAll(".category-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          state.category = chip.getAttribute("data-category");
          state.visibleCount = 8;
          syncCategoryChips();
          renderProducts();
        });
      });

      const searchInput = document.getElementById("shop-search-input");
      const clearBtn = document.getElementById("shop-clear-search");
      searchInput?.addEventListener("input", (e) => {
        state.search = e.target.value.trim().toLowerCase();
        clearBtn?.classList.toggle("hidden", !state.search);
        renderProducts();
      });
      clearBtn?.addEventListener("click", () => {
        searchInput.value = "";
        state.search = "";
        clearBtn.classList.add("hidden");
        renderProducts();
      });

      texEl?.addEventListener("change", (e) => {
        state.texture = e.target.value;
        renderProducts();
      });

      const handleSort = (e) => {
        state.sort = e.target.value;
        const d = document.getElementById("sortSelectDesktop");
        const m = document.getElementById("sortSelectMobile");
        if (d) d.value = state.sort;
        if (m) m.value = state.sort;
        renderProducts();
      };
      document.getElementById("sortSelectDesktop")?.addEventListener("change", handleSort);
      document.getElementById("sortSelectMobile")?.addEventListener("change", handleSort);

      // Filter drawer
      const filterSheet = document.getElementById("filterSheet");
      const openFilter = () => {
        filterSheet.classList.remove("hidden");
        filterSheet.classList.add("flex");
      };
      const closeFilter = () => {
        filterSheet.classList.add("hidden");
        filterSheet.classList.remove("flex");
      };
      document.getElementById("filterTriggerBtn")?.addEventListener("click", openFilter);
      document.getElementById("closeFilterBtn")?.addEventListener("click", closeFilter);

      const priceRange = document.getElementById("priceRangeInput");
      priceRange?.addEventListener("input", () => {
        document.getElementById("price-max-label").textContent = `Up to $${priceRange.value}`;
      });

      document.getElementById("applyFilterBtn")?.addEventListener("click", () => {
        state.origins = Array.from(document.querySelectorAll(".origin-filter:checked")).map((i) => i.value);
        state.maxPrice = parseInt(priceRange.value, 10);
        updateFilterBadge();
        closeFilter();
        renderProducts();
        KenLuxe.showToast("Filters applied!");
      });

      document.getElementById("resetFilterBtn")?.addEventListener("click", () => {
        resetAllFilters();
        closeFilter();
      });

      document.getElementById("loadMoreBtn")?.addEventListener("click", () => {
        state.visibleCount = window.KENLUXE_PRODUCTS.length;
        renderProducts();
      });

      renderProducts();

      // Inject ItemList + BreadcrumbList JSON-LD for Google Rich Results
      try {
        const prods = window.KENLUXE_PRODUCTS || [];
        const ld = document.createElement("script");
        ld.type = "application/ld+json";
        ld.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kenluxehair.com/" },
                { "@type": "ListItem", "position": 2, "name": "Shop Collection", "item": "https://www.kenluxehair.com/shop" }
              ]
            },
            {
              "@type": "ItemList",
              "name": "KenLuxe Hair Extensions Catalog",
              "numberOfItems": prods.length,
              "itemListElement": prods.slice(0, 27).map((p, i) => ({
                "@type": "ListItem",
                "position": i + 1,
                "url": `https://www.kenluxehair.com/product?id=${encodeURIComponent(p.id)}`,
                "name": p.name,
                "image": `https://www.kenluxehair.com/${p.image}`
              }))
            }
          ]
        });
        document.head.appendChild(ld);
      } catch {}
    });

    function syncCategoryChips() {
      document.querySelectorAll(".category-chip").forEach((c) => {
        const active = c.getAttribute("data-category") === state.category;
        c.className = active
          ? "category-chip shrink-0 px-4 py-2 text-xs font-bold rounded-full bg-secondary-container text-on-secondary-container transition-all shadow-sm"
          : "category-chip shrink-0 px-4 py-2 text-xs font-medium rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface transition-all";
      });
    }

    function updateFilterBadge() {
      const count = state.origins.length + (state.maxPrice < 900 ? 1 : 0);
      document.getElementById("filter-btn-label").textContent = count > 0 ? `Filter (${count})` : "Filter";
    }

    function resetAllFilters() {
      state.category = "all";
      state.texture = "all";
      state.search = "";
      state.origins = [];
      state.maxPrice = 900;
      state.visibleCount = 14;
      document.getElementById("shop-search-input").value = "";
      document.getElementById("shop-clear-search").classList.add("hidden");
      document.getElementById("textureSelect").value = "all";
      document.getElementById("priceRangeInput").value = 900;
      document.getElementById("price-max-label").textContent = "Up to $900";
      document.querySelectorAll(".origin-filter").forEach((cb) => (cb.checked = false));
      syncCategoryChips();
      updateFilterBadge();
      renderProducts();
    }

    function getFilteredProducts() {
      let list = [...(window.KENLUXE_PRODUCTS || [])];

      if (state.category !== "all") {
        if (state.category === "hd-lace") {
          list = list.filter((p) => p.category === "hd-lace" || p.category === "frontals");
        } else {
          list = list.filter((p) => p.category === state.category);
        }
      }
      if (state.texture !== "all") {
        list = list.filter((p) => p.texture === state.texture);
      }
      if (state.search) {
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(state.search) ||
            p.description.toLowerCase().includes(state.search) ||
            p.textureLabel.toLowerCase().includes(state.search) ||
            p.origin.toLowerCase().includes(state.search)
        );
      }
      if (state.origins.length > 0) {
        list = list.filter((p) => state.origins.includes(p.origin));
      }
      if (state.maxPrice < 900) {
        list = list.filter((p) => p.price <= state.maxPrice);
      }

      if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
      else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
      else if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);

      return list;
    }

    function renderProducts() {
      const grid = document.getElementById("shop-product-grid");
      const empty = document.getElementById("shop-empty-state");
      const pag = document.getElementById("shop-pagination");
      const list = getFilteredProducts();

      document.getElementById("style-count-badge").textContent = `${list.length} ${list.length === 1 ? "Style" : "Styles"}`;

      if (list.length === 0) {
        grid.innerHTML = "";
        empty.classList.remove("hidden");
        empty.classList.add("flex");
        pag.classList.add("hidden");
        return;
      }

      empty.classList.add("hidden");
      empty.classList.remove("flex");
      pag.classList.remove("hidden");

      const visible = list.slice(0, state.visibleCount);
      grid.innerHTML = visible
        .map((p) => {
          const wish = KenLuxe.isWishlisted(p.id);
          return `
            <article class="luxe-card group flex flex-col bg-surface-container-lowest rounded-2xl p-2.5 sm:p-3 shadow-sm border border-outline-variant/20 relative">
              <div class="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-surface-container">
                <a href="/product?id=${encodeURIComponent(p.id)}" class="block w-full h-full">
                  <img src="${p.image}" alt="${p.name}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </a>
                ${p.badge ? `<span class="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-sm ${p.badgeColor || "bg-on-surface text-surface"}">${p.badge}</span>` : ""}
                <button type="button" data-wishlist-id="${p.id}" onclick="event.preventDefault(); KenLuxe.toggleWishlist('${p.id}')" aria-label="Save to wishlist" class="absolute top-2 right-2 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-md flex items-center justify-center text-on-surface hover:text-error transition-colors shadow-sm">
                  <span class="material-symbols-outlined text-[16px] ${wish ? "icon-filled text-error" : ""}">${wish ? "favorite" : "favorite_border"}</span>
                </button>
              </div>
              <div class="flex flex-col gap-1 mt-2.5 flex-1 justify-between">
                <div>
                  <div class="flex items-center gap-1 text-[11px] text-tertiary">
                    <span class="material-symbols-outlined text-[13px] icon-filled">star</span>
                    <span class="font-bold text-on-surface">${p.rating.toFixed(1)}</span>
                    <span class="text-on-surface-variant text-[10px]">(${p.reviews})</span>
                  </div>
                  <a href="/product?id=${encodeURIComponent(p.id)}" class="block mt-0.5">
                    <h3 class="text-xs sm:text-[13px] font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug">${p.name}</h3>
                  </a>
                  <p class="text-[10px] sm:text-[11px] text-on-surface-variant mt-0.5">Length: ${p.lengthRange}</p>
                </div>
                <div class="pt-2 flex flex-col gap-2">
                  <div class="flex items-baseline justify-between gap-1">
                    <div class="flex items-baseline gap-1.5">
                      <span class="text-xs sm:text-sm font-extrabold text-primary">${KenLuxe.formatMoney(p.price)}</span>
                      ${p.compareAtPrice ? `<span class="text-[10px] line-through text-outline">${KenLuxe.formatMoney(p.compareAtPrice)}</span>` : ""}
                    </div>
                    <span class="text-[9px] text-tertiary font-bold uppercase truncate">${p.metaNote || p.tag}</span>
                  </div>
                  <div class="grid grid-cols-2 gap-1.5 pt-0.5">
                    <button type="button" onclick="openQuickView('${p.id}')" class="py-2 px-1.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[10px] sm:text-[11px] font-semibold rounded-lg text-center transition-colors">Quick View</button>
                    <button type="button" onclick="KenLuxe.addToCart('${p.id}', {openDrawer:true})" class="py-2 px-1.5 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-[10px] sm:text-[11px] font-semibold rounded-lg flex items-center justify-center gap-0.5 active:scale-95 transition-all">
                      <span class="material-symbols-outlined text-[13px]">add_shopping_cart</span>
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      const pct = Math.round((visible.length / list.length) * 100);
      document.getElementById("showing-label").textContent = `Showing ${visible.length} of ${list.length} Products`;
      document.getElementById("showing-progress").style.width = `${pct}%`;
      const loadBtn = document.getElementById("loadMoreBtn");
      if (visible.length >= list.length) {
        loadBtn.classList.add("hidden");
      } else {
        loadBtn.classList.remove("hidden");
      }
    }

    function openQuickView(id) {
      const p = KenLuxe.getProductById(id);
      if (!p) return;
      document.getElementById("qvImg").src = p.image;
      document.getElementById("qvTitle").textContent = p.name;
      document.getElementById("qvPrice").textContent = KenLuxe.formatMoney(p.price);
      document.getElementById("qvLength").textContent = `Lengths: ${p.lengthRange} • ${p.textureLabel}`;
      document.getElementById("qvDesc").textContent = p.description;
      document.getElementById("qvFullLink").href = `/product?id=${encodeURIComponent(p.id)}`;
      document.getElementById("qvAddBtn").onclick = () => {
        closeQuickView();
        KenLuxe.addToCart(p.id, { openDrawer: true });
      };
      const m = document.getElementById("quickViewModal");
      m.classList.remove("hidden");
      m.classList.add("flex");
    }

    function closeQuickView() {
      const m = document.getElementById("quickViewModal");
      m.classList.add("hidden");
      m.classList.remove("flex");
    }
