let shippingMethod = "standard";
    let appliedPromo = null;
    let selectedPaymentMethod = "Stripe Card / Apple Pay";

    document.addEventListener("DOMContentLoaded", () => {
      KenLuxe.renderSharedChrome("bag");
      renderBagPage();
      startReservationCountdown();
      window.addEventListener("kenluxe:cart-updated", renderBagPage);
      handleStripeReturn();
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

      const headingEl = document.getElementById("bag-items-heading");
      if (headingEl) headingEl.textContent = `Your Bag Items (${count})`;
      const mobileTopTotal = document.getElementById("bag-mobile-top-total");
      if (mobileTopTotal) mobileTopTotal.textContent = KenLuxe.formatMoney(totals.total);

      // Render items
      document.getElementById("bag-items-list").innerHTML = cart
        .map(
          (item) => `
          <div class="bg-surface-container-lowest rounded-2xl p-3.5 sm:p-4 shadow-sm border border-outline-variant/20 transition-all">
            <div class="flex gap-3.5 sm:gap-4">
              <a href="/product?id=${encodeURIComponent(item.productId)}" class="relative w-20 h-24 sm:w-24 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-surface-container">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />
                <span class="absolute bottom-1 left-1 px-1.5 py-0.5 text-[9px] font-bold rounded bg-primary/90 text-on-primary">${item.tag || "Virgin"}</span>
              </a>
              <div class="flex flex-col justify-between flex-1 min-w-0">
                <div>
                  <div class="flex items-start justify-between gap-2">
                    <a href="/product?id=${encodeURIComponent(item.productId)}" class="text-xs sm:text-sm font-bold text-on-surface hover:text-primary leading-snug line-clamp-2">${item.name}</a>
                    <button type="button" onclick="KenLuxe.removeCartItem('${item.cartKey.replace(/'/g, "\\'")}')" aria-label="Remove item" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-surface-container hover:bg-error/10 text-on-surface-variant hover:text-error text-[11px] font-semibold shrink-0 transition-colors">
                      <span class="material-symbols-outlined text-[16px]">delete_outline</span>
                      <span>Remove</span>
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
                <div class="flex items-center justify-between pt-3 gap-2">
                  <span class="text-sm font-black text-primary">${KenLuxe.formatMoney(item.price * item.qty)}</span>
                  <div class="flex items-center rounded-xl bg-surface-container px-1.5 py-1 gap-2 shadow-inner">
                    <button type="button" onclick="KenLuxe.updateCartQty('${item.cartKey.replace(/'/g, "\\'")}', -1)" aria-label="${item.qty === 1 ? "Remove item" : "Decrease quantity"}" class="kl-touch-btn flex items-center justify-center font-bold text-on-surface hover:text-primary rounded-lg active:scale-90 transition-transform">${item.qty === 1 ? '<span class="material-symbols-outlined text-[16px] text-error">delete</span>' : "−"}</button>
                    <span class="text-xs font-bold min-w-[20px] text-center">${item.qty}</span>
                    <button type="button" onclick="KenLuxe.updateCartQty('${item.cartKey.replace(/'/g, "\\'")}', 1)" aria-label="Increase quantity" class="kl-touch-btn flex items-center justify-center font-bold text-on-surface hover:text-primary rounded-lg active:scale-90 transition-transform">+</button>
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

    function setPaymentAlert(msg) {
      const box = document.getElementById("bag-payment-alert");
      if (!box) return;
      if (!msg) {
        box.classList.add("hidden");
        box.textContent = "";
      } else {
        box.textContent = msg;
        box.classList.remove("hidden");
      }
    }

    function handleClearBag() {
      if (KenLuxe.getCartCount() === 0) return;
      KenLuxe.clearCart(true);
    }

    function scrollToPaymentSection() {
      const target = document.getElementById("bag-checkout-btn") || document.getElementById("checkout-form");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    async function expressStripeCheckout(methodLabel) {
      setPaymentAlert("");
      selectedPaymentMethod = methodLabel || "Stripe Express";
      await startStripeCheckout(selectedPaymentMethod);
    }

    async function submitCheckoutForm() {
      setPaymentAlert("");
      const form = document.getElementById("checkout-form");
      if (!form.reportValidity()) return;
      await startStripeCheckout(selectedPaymentMethod);
    }

    async function startStripeCheckout(method) {
      const cart = KenLuxe.getCart();
      if (cart.length === 0) return;

      const btn = document.getElementById("bag-checkout-btn");
      const lbl = document.getElementById("bag-checkout-label");
      const prevLabel = lbl ? lbl.textContent : "Pay Securely via Stripe";
      if (btn) btn.disabled = true;
      if (lbl) lbl.textContent = "Connecting to Stripe...";

      const subtotal = KenLuxe.getCartSubtotal();
      const totals = calculateTotals(subtotal);
      const count = KenLuxe.getCartCount();
      const orderNumber = `KL-${Math.floor(100000 + Math.random() * 900000)}`;
      const fname = document.getElementById("chk-fname").value.trim() || "VIP";
      const lname = document.getElementById("chk-lname").value.trim() || "Client";
      const email = document.getElementById("chk-email").value.trim() || "";
      const phone = document.getElementById("chk-phone").value.trim() || "Not provided";
      const address = document.getElementById("chk-address").value.trim();
      const city = document.getElementById("chk-city").value.trim();
      const state = document.getElementById("chk-state").value.trim();
      const zip = document.getElementById("chk-zip").value.trim();

      const pendingSnapshot = {
        orderNumber,
        fname,
        lname,
        email: email || "Not provided",
        phone,
        shippingMethod,
        fullShippingAddress:
          shippingMethod === "pickup"
            ? "Boutique Studio Pickup (4604 Runnymeade Rd, Owings Mills, MD 21117, USA)"
            : [address, city, state, zip].filter(Boolean).join(", ") || "Collected at Stripe Checkout",
        promoCode: appliedPromo ? appliedPromo.code : "",
        discount: totals.discount,
        total: totals.total,
        count,
        paymentMethod: method,
        items: cart.map((i) => ({
          productId: i.productId,
          name: i.name,
          length: i.length,
          texture: i.texture,
          color: i.color,
          qty: i.qty,
          price: i.price,
          category: KenLuxe.getProductById(i.productId)?.category || "bundles"
        }))
      };

      try {
        localStorage.setItem("kenluxe_pending_order_v1", JSON.stringify(pendingSnapshot));
      } catch {}

      try {
        const resp = await fetch("/api/create-checkout-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "cart",
            orderNumber,
            shippingMethod,
            promoCode: appliedPromo ? appliedPromo.code : "",
            paymentMethod: method,
            customer: { fname, lname, email, phone, address, city, state, zip },
            items: cart.map((i) => ({
              productId: i.productId,
              length: i.length,
              texture: i.texture,
              color: i.color,
              qty: i.qty
            }))
          })
        });

        const data = await resp.json();
        if (resp.ok && data.ok && data.url) {
          window.location.href = data.url;
          return;
        }
        const errMsg = data.error || "Unable to start Stripe Checkout. Please try again or order via WhatsApp.";
        setPaymentAlert(errMsg);
        KenLuxe.showToast(errMsg, "error");
      } catch {
        const offlineMsg = "Unable to reach Stripe payment server. Check your connection or complete via WhatsApp Stylist below.";
        setPaymentAlert(offlineMsg);
        KenLuxe.showToast(offlineMsg, "error");
      } finally {
        if (btn) btn.disabled = false;
        if (lbl) lbl.textContent = prevLabel;
      }
    }

    async function handleStripeReturn() {
      const params = new URLSearchParams(window.location.search);
      const payState = params.get("payment");
      const sessionId = params.get("session_id");

      if (payState === "cancelled") {
        KenLuxe.showToast("Payment paused — your luxury bag items are still saved.", "info");
        history.replaceState({}, "", "/bag");
        return;
      }
      if (payState !== "success" || !sessionId) return;

      KenLuxe.showToast("Verifying Stripe payment...", "hourglass_top");
      try {
        const resp = await fetch(`/api/verify-checkout-session?session_id=${encodeURIComponent(sessionId)}`);
        const data = await resp.json();
        if (!resp.ok || !data.ok || !data.paid) {
          setPaymentAlert("Your payment could not be confirmed yet. Please wait a moment or message Concierge with your receipt.");
          return;
        }

        let draft = {};
        try {
          draft = JSON.parse(localStorage.getItem("kenluxe_pending_order_v1") || "{}");
          localStorage.removeItem("kenluxe_pending_order_v1");
        } catch {}

        await finalizePaidOrder(data, draft);
        history.replaceState({}, "", "/bag");
      } catch {
        setPaymentAlert("Could not verify Stripe session right now. Please contact kenluxehair@gmail.com if your card was charged.");
      }
    }

    async function finalizePaidOrder(stripeData, draft) {
      const orderNumber = draft.orderNumber || stripeData.metadata?.order_number || `KL-${Math.floor(100000 + Math.random() * 900000)}`;
      const fname = draft.fname || (stripeData.customerName ? stripeData.customerName.split(" ")[0] : "VIP");
      const customerName = draft.fname ? `${draft.fname} ${draft.lname || ""}`.trim() : (stripeData.customerName || stripeData.metadata?.customer_name || "VIP Client");
      const email = (draft.email && draft.email !== "Not provided") ? draft.email : (stripeData.customerEmail || "Not provided");
      const phone = (draft.phone && draft.phone !== "Not provided") ? draft.phone : (stripeData.customerPhone || stripeData.metadata?.customer_phone || "Not provided");
      const fullShippingAddress = (draft.fullShippingAddress && !draft.fullShippingAddress.includes("Collected at Stripe"))
        ? draft.fullShippingAddress
        : (stripeData.shippingAddress || draft.fullShippingAddress || stripeData.metadata?.shipping_address || "Confirmed via Stripe Checkout");
      const items = Array.isArray(draft.items) && draft.items.length > 0 ? draft.items : [];
      const count = draft.count || items.reduce((s, i) => s + (i.qty || 1), 0) || 1;
      const totalUsd = stripeData.amountTotal ? stripeData.amountTotal / 100 : (draft.total || 0);
      const method = draft.paymentMethod || "Stripe Checkout";
      const now = new Date();
      const itemsText = items.length > 0
        ? items.map((i) => `${i.qty}x ${i.name} (${i.length}, ${i.texture}) - ${KenLuxe.formatMoney(i.price * i.qty)}`).join(" | ")
        : (stripeData.metadata?.items_summary || "KenLuxe Order");

      const existingOrders = KenLuxe.getOrders();
      if (!existingOrders.some((o) => o.stripeSessionId === stripeData.id)) {
        KenLuxe.saveOrder({
          orderNumber,
          date: now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          isoDate: now.toISOString().slice(0, 10),
          customer: customerName,
          email,
          phone,
          shippingAddress: fullShippingAddress,
          items,
          itemCount: count,
          total: totalUsd,
          paymentMethod: method,
          status: "Paid via Stripe",
          stripeSessionId: stripeData.id,
          stripePaymentIntent: stripeData.paymentIntentId || ""
        });
      }

      document.getElementById("conf-order-num").textContent = `ORDER #${orderNumber}`;
      document.getElementById("conf-message").textContent = `Thank you, ${fname}! Your Stripe payment (${KenLuxe.formatMoney(totalUsd)}) is verified and your KenLuxe order is queued at our Owings Mills Boutique (4604 Runnymeade Rd).`;
      document.getElementById("conf-summary").innerHTML = `
        <div class="flex justify-between"><span class="text-on-surface-variant">Items</span><span class="font-bold">${count} Luxury Pieces</span></div>
        <div class="flex justify-between"><span class="text-on-surface-variant">Payment Status</span><span class="font-bold text-emerald-700">Paid via Stripe (${stripeData.paymentIntentId || stripeData.id.slice(0, 18)})</span></div>
        <div class="flex justify-between"><span class="text-on-surface-variant">Total Paid</span><span class="font-black text-primary">${KenLuxe.formatMoney(totalUsd)}</span></div>
      `;
      const confWaBtn = document.getElementById("conf-whatsapp-link");
      if (confWaBtn) {
        const confMsg = `Hello KenLuxe! I just paid for Order #${orderNumber} via Stripe (${KenLuxe.formatMoney(totalUsd)}).\nItems: ${itemsText}\nDelivery: ${fullShippingAddress}\nStripe Ref: ${stripeData.paymentIntentId || stripeData.id}`;
        confWaBtn.onclick = () => KenLuxe.openWhatsApp(confMsg);
      }

      const statusBox = document.getElementById("conf-email-status");
      const statusText = document.getElementById("conf-email-status-text");
      const mailtoEl = document.getElementById("conf-mailto-link");
      if (statusText) statusText.textContent = "Sending paid order details to kenluxehair@gmail.com...";

      KenLuxe.clearCart();
      const modal = document.getElementById("orderSuccessModal");
      modal.classList.remove("hidden");
      modal.classList.add("flex");

      const mailRes = await KenLuxe.dispatchOrderEmails({
        kind: "order",
        orderNumber,
        customerName,
        customerEmail: email,
        stripeSessionId: stripeData.id,
        subject: `PAID KenLuxe Order #${orderNumber} — ${KenLuxe.formatMoney(totalUsd)}`,
        fields: {
          "Order Number": orderNumber,
          "Stripe Status": "PAID VERIFIED",
          "Stripe Payment ID": stripeData.paymentIntentId || stripeData.id,
          "Customer Name": customerName,
          "Customer Email": email,
          "Customer Phone": phone,
          "Shipping / Pickup": fullShippingAddress,
          "Delivery Method": (draft.shippingMethod || stripeData.metadata?.shipping_method || "standard").toUpperCase(),
          "Payment Method": method,
          "Ordered Items": itemsText,
          "Promo Applied": draft.promoCode ? `${draft.promoCode} (-${KenLuxe.formatMoney(draft.discount || 0)})` : (stripeData.metadata?.promo_code || "None"),
          "Total Paid": KenLuxe.formatMoney(totalUsd)
        }
      });

      if (mailtoEl && mailRes.mailtoUrl) mailtoEl.href = mailRes.mailtoUrl;
      if (statusText && statusBox) {
        if (mailRes.ok) {
          if (mailRes.needsActivation) {
            statusText.textContent = "Activation notice sent to kenluxehair@gmail.com (confirm once to receive all orders).";
          } else if (mailRes.customerSent && email && email !== "Not provided") {
            statusText.textContent = `Confirmation receipt sent to ${email} & order details sent to kenluxehair@gmail.com!`;
          } else {
            statusText.textContent = "Paid order details automatically sent to kenluxehair@gmail.com!";
          }
          statusBox.className = "px-3.5 py-2.5 rounded-xl bg-emerald-100 text-[11px] font-semibold text-emerald-800 flex items-center justify-center gap-2";
        } else {
          statusText.textContent = "Payment confirmed! Tap 'Open Order Email Copy' below to send receipt via your mail app.";
          statusBox.className = "px-3.5 py-2.5 rounded-xl bg-tertiary-fixed/60 text-[11px] font-semibold text-on-tertiary-fixed flex items-center justify-center gap-2";
        }
      }
    }
