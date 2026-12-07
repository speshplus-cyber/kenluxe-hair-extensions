let shippingMethod = "standard";
    let appliedPromo = null;
    let selectedPaymentMethod = "Credit / Debit Card";

    document.addEventListener("DOMContentLoaded", () => {
      KenLuxe.renderSharedChrome("bag");
      renderBagPage();
      startReservationCountdown();
      window.addEventListener("kenluxe:cart-updated", renderBagPage);
    });

    function startReservationCountdown() {
      let secs = 14 * 60 + 52;
      const el = document.getElementById("reservation-timer");
      setInterval(() => {
        if (secs > 0) secs--;
        const m = String(Math.floor(secs / 60)).padStart(2, "0");
        const s = String(secs % 60).padStart(2, "0");
        if (el) el.textContent = `${m}:${s}`;
      }, 1000);
    }

    function setShippingMethod(method) {
      shippingMethod = method;
      renderBagPage();
    }

    function selectPayment(btn) {
      selectedPaymentMethod = btn.getAttribute("data-pay");
      document.querySelectorAll(".pay-opt").forEach((b) => {
        b.classList.remove("bg-secondary-container", "border-primary", "shadow-sm");
        b.classList.add("bg-surface-container-high", "border-transparent");
      });
      btn.classList.remove("bg-surface-container-high", "border-transparent");
      btn.classList.add("bg-secondary-container", "border-primary", "shadow-sm");
    }

    function applyPromoCode() {
      const code = document.getElementById("promo-input").value.trim().toUpperCase();
      const fb = document.getElementById("promo-feedback");
      fb.classList.remove("hidden");
      if (window.KENLUXE_PROMOS[code]) {
        appliedPromo = { code, ...window.KENLUXE_PROMOS[code] };
        fb.className = "text-[11px] font-semibold mt-2 flex items-center gap-1 text-tertiary";
        fb.innerHTML = `<span class="material-symbols-outlined text-[15px]">check_circle</span><span>Code <strong>${code}</strong> applied — ${appliedPromo.label}!</span>`;
        KenLuxe.showToast(`VIP Code ${code} applied!`);
      } else {
        appliedPromo = null;
        fb.className = "text-[11px] font-semibold mt-2 flex items-center gap-1 text-error";
        fb.innerHTML = `<span class="material-symbols-outlined text-[15px]">error</span><span>Invalid code. Try <strong>LUXE10</strong> or <strong>LUXEBABE15</strong>.</span>`;
      }
      renderBagPage();
    }

    function calculateTotals(subtotal) {
      const discount = appliedPromo ? (subtotal * appliedPromo.percent) / 100 : 0;
      const afterDiscount = Math.max(0, subtotal - discount);

      let shippingCost = 0;
      if (shippingMethod === "standard") {
        shippingCost = afterDiscount >= window.KENLUXE_BRAND.freeShippingThreshold ? 0 : 12;
      } else if (shippingMethod === "express") {
        shippingCost = afterDiscount >= window.KENLUXE_BRAND.expressFreeThreshold ? 0 : 28;
      } else {
        shippingCost = 0;
      }

      return { subtotal, discount, shippingCost, total: afterDiscount + shippingCost };
    }

    function renderBagPage() {
      const cart = KenLuxe.getCart();
      const count = KenLuxe.getCartCount();
      const emptyEl = document.getElementById("bag-empty-state");
      const activeEl = document.getElementById("bag-active-layout");

      document.getElementById("bag-count-subtitle").textContent = `${count} Hand-Selected Luxury ${count === 1 ? "Piece" : "Pieces"}`;

      if (cart.length === 0) {
        emptyEl.classList.remove("hidden");
        emptyEl.classList.add("flex");
        activeEl.classList.add("hidden");
        return;
      }

      emptyEl.classList.add("hidden");
      emptyEl.classList.remove("flex");
      activeEl.classList.remove("hidden");

      const subtotal = KenLuxe.getCartSubtotal();
      const totals = calculateTotals(subtotal);

      // Express shipping progress ($440 target)
      const expressTarget = window.KENLUXE_BRAND.expressFreeThreshold;
      const remain = Math.max(0, expressTarget - subtotal);
      const pct = Math.min(100, Math.round((subtotal / expressTarget) * 100));
      document.getElementById("shipping-progress-pct").textContent = `${pct}%`;
      document.getElementById("shipping-progress-bar").style.width = `${pct}%`;
      document.getElementById("shipping-progress-text").innerHTML =
        remain > 0
          ? `Add <strong class="text-tertiary underline underline-offset-2">${KenLuxe.formatMoney(remain)}</strong> more for Free Express Luxury Shipping!`
          : `<strong class="text-primary">VIP Tier Unlocked: Free Express Overnight Courier!</strong>`;

      // Render items
      document.getElementById("bag-items-list").innerHTML = cart
        .map(
          (item) => `
          <div class="bg-surface-container-lowest rounded-2xl p-4 shadow-sm border border-outline-variant/20 transition-all">
            <div class="flex gap-4">
              <a href="/product?id=${encodeURIComponent(item.productId)}" class="relative w-24 h-28 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />
                <span class="absolute bottom-1 left-1 px-1.5 py-0.5 text-[9px] font-bold rounded bg-primary/90 text-on-primary">${item.tag || "Virgin"}</span>
              </a>
              <div class="flex flex-col justify-between flex-1 min-w-0">
                <div>
                  <div class="flex items-start justify-between gap-2">
                    <a href="/product?id=${encodeURIComponent(item.productId)}" class="text-sm font-bold text-on-surface hover:text-primary leading-snug">${item.name}</a>
                    <button type="button" onclick="KenLuxe.removeCartItem('${item.cartKey.replace(/'/g, "\\'")}')" aria-label="Remove item" class="text-outline hover:text-error p-1 transition-colors">
                      <span class="material-symbols-outlined text-[19px]">delete_outline</span>
                    </button>
                  </div>
                  <div class="flex flex-wrap gap-x-2 gap-y-0.5 mt-1 text-[11px] text-on-surface-variant">
                    <span>Length: <strong class="text-on-surface">${item.length}</strong></span>
                    <span>•</span>
                    <span>Style: <strong class="text-on-surface">${item.texture}</strong></span>
                    <span>•</span>
                    <span>Color: <strong class="text-on-surface">${item.color}</strong></span>
                  </div>
                </div>
                <div class="flex items-center justify-between pt-3">
                  <span class="text-sm font-black text-primary">${KenLuxe.formatMoney(item.price * item.qty)}</span>
                  <div class="flex items-center rounded-xl bg-surface-container px-1.5 py-1 gap-2.5 shadow-inner">
                    <button type="button" onclick="KenLuxe.updateCartQty('${item.cartKey.replace(/'/g, "\\'")}', -1)" class="w-6 h-6 flex items-center justify-center font-bold text-on-surface hover:text-primary">−</button>
                    <span class="text-xs font-bold min-w-[16px] text-center">${item.qty}</span>
                    <button type="button" onclick="KenLuxe.updateCartQty('${item.cartKey.replace(/'/g, "\\'")}', 1)" class="w-6 h-6 flex items-center justify-center font-bold text-on-surface hover:text-primary">+</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `
        )
        .join("");

      // Update shipping option labels
      const afterDisc = Math.max(0, subtotal - totals.discount);
      document.getElementById("ship-opt-standard-price").textContent = afterDisc >= window.KENLUXE_BRAND.freeShippingThreshold ? "FREE" : "$12.00";
      document.getElementById("ship-opt-express-price").textContent = afterDisc >= window.KENLUXE_BRAND.expressFreeThreshold ? "FREE" : "$28.00";

      // Update summary numbers
      document.getElementById("summary-items-label").textContent = `Subtotal (${count} ${count === 1 ? "piece" : "pieces"})`;
      document.getElementById("subtotal-display").textContent = KenLuxe.formatMoney(subtotal);

      const discRow = document.getElementById("discount-row");
      if (totals.discount > 0) {
        discRow.classList.remove("hidden");
        discRow.classList.add("flex");
        document.getElementById("discount-label").textContent = `VIP Code (${appliedPromo.code} -${appliedPromo.percent}%)`;
        document.getElementById("discount-display").textContent = `-${KenLuxe.formatMoney(totals.discount)}`;
      } else {
        discRow.classList.add("hidden");
        discRow.classList.remove("flex");
      }

      document.getElementById("shipping-display").textContent = totals.shippingCost === 0 ? "FREE" : KenLuxe.formatMoney(totals.shippingCost);
      document.getElementById("total-display").textContent = KenLuxe.formatMoney(totals.total);
      document.getElementById("cta-total").textContent = KenLuxe.formatMoney(totals.total);
      document.getElementById("klarna-split").textContent = `4 × ${KenLuxe.formatMoney(totals.total / 4)}`;

      // WhatsApp Order Action
      const waSummary = cart.map((i) => `• ${i.qty}x ${i.name} (${i.length}, ${i.texture})`).join("\n");
      const waBagBtn = document.getElementById("bag-whatsapp-order-btn");
      if (waBagBtn) {
        const waBagMsg = `Hello KenLuxe Concierge! I would like to place my order:\n${waSummary}\nEstimated Total: ${KenLuxe.formatMoney(totals.total)}`;
        waBagBtn.onclick = () => KenLuxe.openWhatsApp(waBagMsg);
      }
    }

    function submitCheckoutForm() {
      const form = document.getElementById("checkout-form");
      if (!form.reportValidity()) return;
      completeCheckout(selectedPaymentMethod);
    }

    async function completeCheckout(method) {
      const cart = KenLuxe.getCart();
      if (cart.length === 0) return;
      const subtotal = KenLuxe.getCartSubtotal();
      const totals = calculateTotals(subtotal);
      const count = KenLuxe.getCartCount();
      const orderNumber = `KL-${Math.floor(100000 + Math.random() * 900000)}`;
      const fname = document.getElementById("chk-fname").value.trim() || "VIP";
      const lname = document.getElementById("chk-lname").value.trim() || "Client";
      const email = document.getElementById("chk-email").value.trim() || "Not provided";
      const phone = document.getElementById("chk-phone").value.trim() || "Not provided";
      const street = document.getElementById("chk-address").value.trim();
      const city = document.getElementById("chk-city").value.trim();
      const stateVal = document.getElementById("chk-state").value.trim();
      const zip = document.getElementById("chk-zip").value.trim();
      const fullShippingAddress = shippingMethod === "pickup"
        ? "Boutique Studio Pickup (4604 Runnymeade Rd, Owings Mills, MD 21117, USA)"
        : ([street, city, stateVal, zip].filter(Boolean).join(", ") || "Express Checkout / Address to be confirmed");
      const now = new Date();
      const itemsText = cart.map((i) => `${i.qty}x ${i.name} (${i.length}, ${i.texture}) - ${KenLuxe.formatMoney(i.price * i.qty)}`).join(" | ");

      KenLuxe.saveOrder({
        orderNumber,
        date: now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        isoDate: now.toISOString().slice(0, 10),
        customer: `${fname} ${lname}`.trim(),
        email,
        phone,
        shippingAddress: fullShippingAddress,
        items: cart.map((i) => ({
          name: i.name,
          length: i.length,
          qty: i.qty,
          price: i.price,
          category: (KenLuxe.getProductById(i.productId)?.category) || "bundles"
        })),
        itemCount: count,
        total: totals.total,
        paymentMethod: method,
        status: "Preparing"
      });

      document.getElementById("conf-order-num").textContent = `ORDER #${orderNumber}`;
      document.getElementById("conf-message").textContent = `Thank you, ${fname}! Your KenLuxe order is confirmed and queued at our Owings Mills Boutique (4604 Runnymeade Rd) for inspection and luxury satin-bag packaging.`;
      document.getElementById("conf-summary").innerHTML = `
        <div class="flex justify-between"><span class="text-on-surface-variant">Items</span><span class="font-bold">${count} Luxury Pieces</span></div>
        <div class="flex justify-between"><span class="text-on-surface-variant">Payment</span><span class="font-bold">${method}</span></div>
        <div class="flex justify-between"><span class="text-on-surface-variant">Total Paid</span><span class="font-black text-primary">${KenLuxe.formatMoney(totals.total)}</span></div>
      `;
      const confWaBtn = document.getElementById("conf-whatsapp-link");
      if (confWaBtn) {
        const confMsg = `Hello KenLuxe! I just placed Order #${orderNumber} (${count} pieces, ${KenLuxe.formatMoney(totals.total)}) via ${method}.\nItems: ${itemsText}\nDelivery: ${fullShippingAddress}`;
        confWaBtn.onclick = () => KenLuxe.openWhatsApp(confMsg);
      }

      const statusBox = document.getElementById("conf-email-status");
      const statusText = document.getElementById("conf-email-status-text");
      const mailtoEl = document.getElementById("conf-mailto-link");
      if (statusText) statusText.textContent = "Sending order details to kenluxehair@gmail.com...";

      KenLuxe.clearCart();
      const modal = document.getElementById("orderSuccessModal");
      modal.classList.remove("hidden");
      modal.classList.add("flex");

      const mailRes = await KenLuxe.sendEmailNotification(`New KenLuxe Order #${orderNumber} — ${KenLuxe.formatMoney(totals.total)}`, {
        "Order Number": orderNumber,
        "Customer Name": `${fname} ${lname}`.trim(),
        "Customer Email": email,
        "Customer Phone": phone,
        "Shipping / Pickup": fullShippingAddress,
        "Delivery Method": shippingMethod.toUpperCase(),
        "Payment Method": method,
        "Ordered Items": itemsText,
        "Promo Applied": appliedPromo ? `${appliedPromo.code} (-${KenLuxe.formatMoney(totals.discount)})` : "None",
        "Total Paid": KenLuxe.formatMoney(totals.total)
      });

      if (mailtoEl && mailRes.mailtoUrl) mailtoEl.href = mailRes.mailtoUrl;
      if (statusText && statusBox) {
        if (mailRes.ok) {
          statusText.textContent = mailRes.needsActivation
            ? "Activation notice sent to kenluxehair@gmail.com (confirm once to receive all orders)."
            : "Order details automatically sent to kenluxehair@gmail.com!";
          statusBox.className = "px-3.5 py-2.5 rounded-xl bg-emerald-100 text-[11px] font-semibold text-emerald-800 flex items-center justify-center gap-2";
        } else {
          statusText.textContent = "Order saved in Admin! Tap 'Open Order Email Copy' below to send via your mail app.";
          statusBox.className = "px-3.5 py-2.5 rounded-xl bg-tertiary-fixed/60 text-[11px] font-semibold text-on-tertiary-fixed flex items-center justify-center gap-2";
        }
      }
    }
