document.addEventListener("DOMContentLoaded", () => {
      KenLuxe.renderSharedChrome("about");
      const wrap = document.getElementById("sitemap-products-list");
      const prods = window.KENLUXE_PRODUCTS || [];
      document.getElementById("sitemap-prod-count").textContent = `${prods.length} Styles Indexed`;
      if (wrap) {
        wrap.innerHTML = prods.map((p) => `
          <a href="/product?id=${encodeURIComponent(p.id)}" class="p-3 rounded-xl bg-surface-container-low hover:bg-secondary-container/40 border border-outline-variant/20 flex items-center justify-between gap-2 transition-colors">
            <span class="font-semibold text-on-surface truncate">${p.name}</span>
            <span class="font-bold text-primary shrink-0">${KenLuxe.formatMoney(p.price)}</span>
          </a>
        `).join("");
      }
    });
