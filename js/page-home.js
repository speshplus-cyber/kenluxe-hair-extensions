document.addEventListener("DOMContentLoaded", () => {
      KenLuxe.renderSharedChrome("home");

      // Hydrate Hero copy from live Admin Brand settings
      if (window.KENLUXE_BRAND) {
        const tagEl = document.getElementById("hero-tagline");
        const headEl = document.getElementById("hero-headline");
        const subEl = document.getElementById("hero-subtitle");
        if (tagEl && window.KENLUXE_BRAND.tagline) tagEl.textContent = window.KENLUXE_BRAND.tagline;
        if (headEl && window.KENLUXE_BRAND.heroHeadline) {
          headEl.innerHTML = `${window.KENLUXE_BRAND.heroHeadline}<br /><span class="italic font-normal text-primary">${window.KENLUXE_BRAND.heroHighlight || ""}</span> ${window.KENLUXE_BRAND.heroHeadlineEnd || ""}`;
        }
        if (subEl && window.KENLUXE_BRAND.heroSubtitle) subEl.textContent = window.KENLUXE_BRAND.heroSubtitle;
      }

      // Render Collections
      const colWrap = document.getElementById("home-collections");
      if (colWrap && window.KENLUXE_COLLECTIONS) {
        colWrap.innerHTML = window.KENLUXE_COLLECTIONS.map((c) => {
          const href = (c.filterKey === "wigs" || c.filterKey === "hd-lace" || c.filterKey === "crochet")
            ? `/shop?category=${encodeURIComponent(c.filterKey)}`
            : `/shop?texture=${encodeURIComponent(c.filterKey)}`;
          return `
            <a href="${href}" class="w-40 lg:w-auto shrink-0 snap-start bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/20 flex flex-col group luxe-card">
              <div class="h-44 lg:h-48 w-full relative overflow-hidden bg-surface-container">
                <img src="${c.image}" alt="${c.name}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ${c.badge ? `<span class="absolute top-2 left-2 text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full ${c.badgeStyle}">${c.badge}</span>` : ""}
              </div>
              <div class="p-3 flex flex-col gap-0.5 flex-1 justify-between">
                <div>
                  <h3 class="text-xs font-bold text-on-surface group-hover:text-primary transition-colors">${c.name}</h3>
                  <p class="text-[10px] text-on-surface-variant mt-0.5">${c.subtitle}</p>
                </div>
                <div class="mt-2 flex items-center text-[11px] font-semibold text-tertiary gap-1">
                  <span>Shop Now</span>
                  <span class="material-symbols-outlined text-[13px] transition-transform group-hover:translate-x-0.5">arrow_forward</span>
                </div>
              </div>
            </a>
          `;
        }).join("");
      }

      // Render Customer Favourites (symmetrical 8 curated bestsellers)
      const favGrid = document.getElementById("home-favourites-grid");
      if (favGrid && window.KENLUXE_PRODUCTS) {
        const featured = window.KENLUXE_PRODUCTS.filter((p) => p.featured).slice(0, 8);
        favGrid.innerHTML = featured.map((p) => KenLuxe.buildProductCard(p, { quickView: false })).join("");
      }

      initHeroSlideshow();
      initBoutiqueSlideshow();
      KenLuxe.refreshReveals();

      // Render Client Love Reviews
      const revWrap = document.getElementById("home-reviews");
      if (revWrap && window.KENLUXE_REVIEWS) {
        revWrap.innerHTML = window.KENLUXE_REVIEWS.map((r) => `
          <div class="w-72 lg:w-auto shrink-0 snap-start bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-2.5">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-0.5 text-tertiary">
                  ${'<span class="material-symbols-outlined text-[14px] icon-filled">star</span>'.repeat(r.rating)}
                </div>
                <span class="text-[9px] font-bold uppercase tracking-wider text-primary bg-primary-fixed px-2 py-0.5 rounded-full">Verified Buyer</span>
              </div>
              <p class="text-xs text-on-surface italic leading-relaxed">“${r.quote}”</p>
            </div>
            <div class="flex items-center gap-2.5 pt-2 border-t border-outline-variant/20">
              <img src="${r.avatar}" alt="${r.name}" class="w-9 h-9 rounded-full object-cover bg-surface-container" />
              <div class="flex flex-col">
                <span class="text-xs font-bold text-on-surface">${r.name}</span>
                <span class="text-[10px] text-on-surface-variant">${r.location} • ${r.product}</span>
              </div>
            </div>
          </div>
        `).join("");
      }

      // Newsletter Submit
      const form = document.getElementById("newsletter-form");
      form?.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailVal = document.getElementById("newsletter-email")?.value?.trim();
        if (emailVal) {
          try {
            const subs = JSON.parse(localStorage.getItem("kenluxe_subscribers_v1") || "[]");
            if (!subs.some((s) => s.email === emailVal)) {
              subs.unshift({ email: emailVal, date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), source: "Home Beauty Circle" });
              localStorage.setItem("kenluxe_subscribers_v1", JSON.stringify(subs));
            }
          } catch {}
        }
        form.classList.add("hidden");
        document.getElementById("newsletter-success")?.classList.remove("hidden");
        KenLuxe.showToast("Welcome! Use code LUXE10 for 10% off.");
      });
    });

    function previewCrochet(prodId, btn) {
      document.querySelectorAll(".cr-pill").forEach((b) => {
        b.className = "cr-pill px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-xs font-semibold hover:border-primary";
      });
      btn.className = "cr-pill px-3.5 py-2 rounded-xl bg-obsidian text-tertiary-fixed text-xs font-bold shadow-sm";

      const imgEl = document.getElementById("crochet-spotlight-img");
      const nameEl = document.getElementById("crochet-spotlight-name");
      const shopCta = document.getElementById("crochet-shop-cta");
      const bookCta = document.getElementById("crochet-book-cta");

      if (prodId === "all") {
        imgEl.src = "assets/images/crochet-master.jpg";
        nameEl.textContent = 'All 11 Crochet Textures (#NC 16"–24")';
        shopCta.href = "/shop?category=crochet";
        bookCta.href = "/book?hair=Crochet";
      } else {
        const p = KenLuxe.getProductById(prodId);
        if (p) {
          imgEl.src = p.image;
          nameEl.textContent = p.shortName || p.name;
          shopCta.href = `/product?id=${encodeURIComponent(p.id)}`;
          bookCta.href = `/book?hair=${encodeURIComponent(p.textureLabel)}`;
        }
      }
    }

    // --- Hero Editorial Auto-Slideshow ---
    const HERO_SLIDES = [
      { pill: "100% Raw Virgin Hair", title: "2+ Year Wear Longevity", sub: "Single-donor cuticles • Invisible Swiss HD Lace", link: "/shop" },
      { pill: '30" Bone Straight • $650', title: 'Bone Straight 30" & 32" Wigs', sub: "Natural 1B, Copper Ombré, #4 & 26 studio shades", link: "/product?id=bone-straight-30-32-wig" },
      { pill: "Look Luxe Experience", title: "Silky Luster From Root to Tip", sub: "Heat-safe to 450°F • Zero tangling or shedding", link: "/shop?category=bundles" },
      { pill: "Glueless Melt Ready", title: "Deep Wave 5x5 HD Closure Wig", sub: "Throw-on glueless piano band • 180%–220% density", link: "/product?id=glueless-deep-wave-wig" },
      { pill: "It's Your Crown", title: "The KenLuxe Signature Collection", sub: "Owings Mills boutique pickup & insured worldwide courier", link: "/book" }
    ];
    let heroIdx = 0;
    let heroTimer = null;

    function initHeroSlideshow() {
      const box = document.getElementById("hero-slideshow");
      if (!box) return;
      renderHeroDots();
      setHeroSlide(0);
      heroTimer = setInterval(() => stepHeroSlide(1), 4500);
      box.addEventListener("mouseenter", () => clearInterval(heroTimer));
      box.addEventListener("mouseleave", () => {
        clearInterval(heroTimer);
        heroTimer = setInterval(() => stepHeroSlide(1), 4500);
      });
    }

    function stepHeroSlide(delta) {
      setHeroSlide((heroIdx + delta + HERO_SLIDES.length) % HERO_SLIDES.length);
    }

    function setHeroSlide(idx) {
      heroIdx = idx;
      const slides = document.querySelectorAll("#hero-slides-track .hero-slide");
      slides.forEach((s, i) => {
        if (i === idx) {
          s.classList.add("opacity-100", "z-10", "slide-active");
          s.classList.remove("opacity-0", "z-0", "pointer-events-none");
        } else {
          s.classList.remove("opacity-100", "z-10", "slide-active");
          s.classList.add("opacity-0", "z-0", "pointer-events-none");
        }
      });
      const meta = HERO_SLIDES[idx];
      if (meta) {
        const pill = document.getElementById("hero-slide-pill");
        const title = document.getElementById("hero-slide-title");
        const sub = document.getElementById("hero-slide-sub");
        const link = document.getElementById("hero-slide-link");
        if (pill) pill.textContent = meta.pill;
        if (title) title.textContent = meta.title;
        if (sub) sub.textContent = meta.sub;
        if (link) link.href = meta.link;
      }
      renderHeroDots();
    }

    function renderHeroDots() {
      const html = HERO_SLIDES.map(
        (_, i) => `<button type="button" onclick="setHeroSlide(${i})" aria-label="Slide ${i + 1}" class="h-1.5 rounded-full transition-all ${i === heroIdx ? "w-5 bg-tertiary-container" : "w-1.5 bg-white/40 hover:bg-white/75"}"></button>`
      ).join("");
      const d = document.getElementById("hero-dots-desktop");
      const m = document.getElementById("hero-dots-mobile");
      if (d) d.innerHTML = html;
      if (m) m.innerHTML = html;
    }

    // --- Boutique Showcase Auto-Slideshow ---
    const BOUTIQUE_SLIDES = [
      { img: "assets/images/boutique-long-straight-wigs.jpg", tag: 'Bone Straight 30" = $650', title: "Long Bone Straight & Ombré Lace Units", link: "/product?id=bone-straight-30-32-wig" },
      { img: "assets/images/shop-boutique-2.jpg", tag: "Signature Wall Display", title: "Blunt Bobs, Headband & Color Units", link: "/shop?category=wigs" },
      { img: "assets/images/shop-boutique-1.jpg", tag: "In-Stock Boutique Shelf", title: "Ready-to-Wear Units & Hanging Bundles", link: "/shop?category=bundles" },
      { img: "assets/images/shop-boutique-3.jpg", tag: "Owings Mills Private Studio", title: "Try-On Lounge & Fringe Pixie Units", link: "/book" },
      { img: "assets/images/straight-color-chart-24.jpg", tag: "26 Studio Shades", title: "Custom Color Swatch Chart (#1 – #613)", link: "/product?id=bone-straight-30-32-wig" }
    ];
    let btqIdx = 0;
    let btqTimer = null;

    function initBoutiqueSlideshow() {
      const box = document.getElementById("boutique-slideshow");
      if (!box) return;
      renderBoutiqueDots();
      setBoutiqueSlide(0);
      btqTimer = setInterval(() => stepBoutiqueSlide(1), 4000);
      box.addEventListener("mouseenter", () => clearInterval(btqTimer));
      box.addEventListener("mouseleave", () => {
        clearInterval(btqTimer);
        btqTimer = setInterval(() => stepBoutiqueSlide(1), 4000);
      });
    }

    function stepBoutiqueSlide(delta) {
      setBoutiqueSlide((btqIdx + delta + BOUTIQUE_SLIDES.length) % BOUTIQUE_SLIDES.length);
    }

    function setBoutiqueSlide(idx) {
      btqIdx = idx;
      const slides = document.querySelectorAll("#boutique-slides-track .btq-slide");
      slides.forEach((s, i) => {
        if (i === idx) {
          s.classList.add("opacity-100", "z-10", "slide-active");
          s.classList.remove("opacity-0", "z-0", "pointer-events-none");
        } else {
          s.classList.remove("opacity-100", "z-10", "slide-active");
          s.classList.add("opacity-0", "z-0", "pointer-events-none");
        }
      });
      const meta = BOUTIQUE_SLIDES[idx];
      if (meta) {
        document.getElementById("btq-slide-tag").textContent = meta.tag;
        document.getElementById("btq-slide-title").textContent = meta.title;
        document.getElementById("btq-slide-link").href = meta.link;
      }
      renderBoutiqueDots();
    }

    function renderBoutiqueDots() {
      const d = document.getElementById("btq-dots");
      if (!d) return;
      d.innerHTML = BOUTIQUE_SLIDES.map(
        (_, i) => `<button type="button" onclick="setBoutiqueSlide(${i})" aria-label="Boutique photo ${i + 1}" class="h-1.5 rounded-full transition-all ${i === btqIdx ? "w-5 bg-tertiary-fixed" : "w-1.5 bg-white/40 hover:bg-white/75"}"></button>`
      ).join("");
    }

    function zoomActiveBoutiqueSlide() {
      const meta = BOUTIQUE_SLIDES[btqIdx];
      if (meta) KenLuxe.openImageLightbox(meta.img, `${meta.tag} — ${meta.title}`);
    }
