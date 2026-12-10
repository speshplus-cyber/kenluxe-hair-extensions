const bkState = {
      service: "Crochet Human Hair Install",
      duration: "90 mins",
      deposit: 40,
      hair: "Crochet Body Wave (BW #NC)",
      length: '18"',
      date: "",
      time: "10:00 AM",
      mode: "In-Studio (Owings Mills, MD)"
    };

    document.addEventListener("DOMContentLoaded", () => {
      KenLuxe.renderSharedChrome("book");

      // Default date to tomorrow
      const tomorrow = new Date(Date.now() + 86400000);
      const iso = tomorrow.toISOString().slice(0, 10);
      const dateInput = document.getElementById("bk-date");
      if (dateInput) {
        dateInput.min = new Date().toISOString().slice(0, 10);
        dateInput.value = iso;
        bkState.date = iso;
      }

      // Check URL params for pre-selected texture or service
      const params = new URLSearchParams(window.location.search);
      const preHair = params.get("hair");
      if (preHair) {
        const sel = document.getElementById("bk-hair-select");
        for (const opt of sel.options) {
          if (opt.value.toLowerCase().includes(preHair.toLowerCase()) || opt.textContent.toLowerCase().includes(preHair.toLowerCase())) {
            sel.value = opt.value;
            break;
          }
        }
      }
      updateHairPreview();
      syncBookingSummary();
      handleBookingStripeReturn();

      document.getElementById("booking-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("bk-name").value.trim();
        const phone = document.getElementById("bk-phone").value.trim();
        const email = document.getElementById("bk-email").value.trim() || "Not provided";
        const notes = document.getElementById("bk-notes").value.trim();
        const ref = "BK-" + Math.floor(10000 + Math.random() * 89999);

        if (bkState.deposit > 0) {
          const btn = document.getElementById("bk-submit-btn");
          const lbl = document.getElementById("bk-submit-label");
          const prevLabel = lbl ? lbl.textContent : "";
          if (btn) btn.disabled = true;
          if (lbl) lbl.textContent = "Opening Stripe Checkout...";

          try {
            localStorage.setItem(
              "kenluxe_pending_booking_v1",
              JSON.stringify({
                ref,
                name,
                phone,
                email,
                notes,
                service: bkState.service,
                hair: bkState.hair,
                length: bkState.length,
                date: bkState.date,
                time: bkState.time,
                mode: bkState.mode,
                deposit: bkState.deposit
              })
            );
          } catch {}

          try {
            const resp = await fetch("/api/create-checkout-session", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                mode: "booking",
                booking: {
                  ref,
                  name,
                  phone,
                  email,
                  notes,
                  service: bkState.service,
                  hair: bkState.hair,
                  length: bkState.length,
                  date: bkState.date,
                  time: bkState.time,
                  mode: bkState.mode
                }
              })
            });
            const data = await resp.json();
            if (resp.ok && data.ok && data.url) {
              window.location.href = data.url;
              return;
            }
            KenLuxe.showToast(data.error || "Unable to connect to Stripe right now.", "error");
          } catch {
            KenLuxe.showToast("Stripe checkout requires a live Vercel deployment or network connection.", "error");
          } finally {
            if (btn) btn.disabled = false;
            if (lbl) lbl.textContent = prevLabel;
          }
          return;
        }

        await finalizeBookingConfirmation({
          ref,
          name,
          phone,
          email,
          notes,
          service: bkState.service,
          hair: bkState.hair,
          length: bkState.length,
          date: bkState.date,
          time: bkState.time,
          mode: bkState.mode,
          depositPaid: false
        });
      });
    });

    async function handleBookingStripeReturn() {
      const params = new URLSearchParams(window.location.search);
      const payState = params.get("payment");
      const sessionId = params.get("session_id");

      if (payState === "cancelled") {
        KenLuxe.showToast("Deposit payment paused — your appointment selections are still filled.", "info");
        history.replaceState({}, "", "/book");
        return;
      }
      if (payState !== "success" || !sessionId) return;

      KenLuxe.showToast("Verifying Stripe deposit payment...", "hourglass_top");
      try {
        const resp = await fetch(`/api/verify-checkout-session?session_id=${encodeURIComponent(sessionId)}`);
        const data = await resp.json();
        if (!resp.ok || !data.ok || !data.paid) {
          KenLuxe.showToast("Could not confirm Stripe deposit yet. Contact concierge if charged.", "error");
          return;
        }
        let draft = {};
        try {
          draft = JSON.parse(localStorage.getItem("kenluxe_pending_booking_v1") || "{}");
          localStorage.removeItem("kenluxe_pending_booking_v1");
        } catch {}

        await finalizeBookingConfirmation({
          ref: draft.ref || data.metadata?.booking_ref || `BK-${Math.floor(10000 + Math.random() * 89999)}`,
          name: draft.name || data.customerName || data.metadata?.customer_name || "VIP Client",
          phone: draft.phone || data.customerPhone || data.metadata?.customer_phone || "Not provided",
          email: draft.email || data.customerEmail || "Not provided",
          notes: draft.notes || "",
          service: draft.service || data.metadata?.service || bkState.service,
          hair: draft.hair || bkState.hair,
          length: draft.length || bkState.length,
          date: draft.date || bkState.date,
          time: draft.time || bkState.time,
          mode: draft.mode || bkState.mode,
          depositPaid: true,
          stripeSessionId: data.id,
          stripePaymentIntent: data.paymentIntentId || "",
          amountPaid: data.amountTotal ? (data.amountTotal / 100).toFixed(2) : ""
        });
        history.replaceState({}, "", "/book");
      } catch {
        KenLuxe.showToast("Error verifying Stripe deposit session.", "error");
      }
    }

    async function finalizeBookingConfirmation(b) {
      const bookingRecord = {
        id: b.ref,
        name: b.name,
        phone: b.phone,
        email: b.email,
        topic: `Booking: ${b.service}`,
        message: `Hair: ${b.hair} (${b.length}) • Date: ${b.date} at ${b.time} • Mode: ${b.mode}${b.depositPaid ? ` • Deposit Paid via Stripe ($${b.amountPaid})` : ""}${b.notes ? " • Notes: " + b.notes : ""}`,
        date: `${b.date} ${b.time}`,
        status: b.depositPaid ? "Deposit Paid (Stripe)" : "Confirmed",
        stripeSessionId: b.stripeSessionId || ""
      };

      try {
        const bookings = JSON.parse(localStorage.getItem("kenluxe_bookings_v1") || "[]");
        if (!b.stripeSessionId || !bookings.some((x) => x.stripeSessionId === b.stripeSessionId)) {
          bookings.unshift(bookingRecord);
          localStorage.setItem("kenluxe_bookings_v1", JSON.stringify(bookings));
          const inqs = JSON.parse(localStorage.getItem("kenluxe_inquiries_v1") || "[]");
          inqs.unshift(bookingRecord);
          localStorage.setItem("kenluxe_inquiries_v1", JSON.stringify(inqs));
        }
      } catch {}

      document.getElementById("bk-conf-code").textContent = `REF #${b.ref}`;
      document.getElementById("bk-conf-msg").textContent = b.depositPaid
        ? `Thank you, ${b.name}! Your $${b.amountPaid} deposit is verified via Stripe and your ${b.service} slot is reserved for ${b.date} at ${b.time}.`
        : `Thank you, ${b.name}! Your ${b.service} slot is reserved for ${b.date} at ${b.time}.`;
      document.getElementById("bk-conf-details").innerHTML = `
        <div class="flex justify-between"><span class="text-on-surface-variant">Service</span><span class="font-bold">${b.service}</span></div>
        <div class="flex justify-between"><span class="text-on-surface-variant">Hair / Length</span><span class="font-bold">${b.hair} (${b.length})</span></div>
        <div class="flex justify-between"><span class="text-on-surface-variant">When</span><span class="font-bold">${b.date} • ${b.time}</span></div>
        <div class="flex justify-between"><span class="text-on-surface-variant">Mode</span><span class="font-bold">${b.mode}</span></div>
        ${b.depositPaid ? `<div class="flex justify-between"><span class="text-on-surface-variant">Stripe Deposit</span><span class="font-black text-emerald-700">$${b.amountPaid} Paid</span></div>` : ""}
      `;
      const waConfBtn = document.getElementById("bk-conf-wa");
      if (waConfBtn) waConfBtn.onclick = () => window.open(buildBookingWhatsAppUrl(b.name, b.phone, b.notes, b.ref), "_blank", "noopener,noreferrer");

      const modal = document.getElementById("bookingSuccessModal");
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      KenLuxe.showToast(b.depositPaid ? "Deposit paid & appointment reserved!" : "Appointment reserved & emailed!");
      await KenLuxe.dispatchOrderEmails({
        kind: "booking",
        orderNumber: b.ref,
        customerName: b.name,
        customerEmail: b.email,
        stripeSessionId: b.stripeSessionId || "",
        subject: `New KenLuxe Appointment #${b.ref} — ${b.service}${b.depositPaid ? " (STRIPE PAID)" : ""}`,
        fields: {
          "Booking Ref": b.ref,
          "Client Name": b.name,
          "Phone / WhatsApp": b.phone,
          "Client Email": b.email,
          "Service": b.service,
          "Hair / Length": `${b.hair} (${b.length})`,
          "Appointment Date & Time": `${b.date} at ${b.time}`,
          "Mode": b.mode,
          "Deposit Payment": b.depositPaid ? `$${b.amountPaid} Paid via Stripe (${b.stripePaymentIntent || b.stripeSessionId})` : "Complimentary ($0)",
          "Notes": b.notes || "None"
        }
      });
    }

    function selectService(btn) {
      document.querySelectorAll(".service-card").forEach((c) => c.classList.remove("booking-card-active"));
      btn.classList.add("booking-card-active");
      bkState.service = btn.getAttribute("data-service");
      bkState.duration = btn.getAttribute("data-duration");
      bkState.deposit = Number(btn.getAttribute("data-deposit") || 0);
      syncBookingSummary();
    }

    function updateHairPreview() {
      const sel = document.getElementById("bk-hair-select");
      const opt = sel.options[sel.selectedIndex];
      bkState.hair = sel.value;
      const img = opt?.getAttribute("data-img") || "assets/images/crochet-master.jpg";
      document.getElementById("booking-hair-preview").src = img;
      document.getElementById("booking-hair-badge").textContent = sel.value;
      syncBookingSummary();
    }

    function selectBkLength(len, btn) {
      bkState.length = len;
      document.querySelectorAll(".bk-len-pill").forEach((b) => {
        b.className = "bk-len-pill px-3.5 py-2 rounded-xl bg-surface-container text-xs font-bold text-on-surface";
      });
      btn.className = "bk-len-pill px-3.5 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold shadow-sm";
      syncBookingSummary();
    }

    function selectTime(t, btn) {
      bkState.time = t;
      document.querySelectorAll(".bk-time-btn").forEach((b) => {
        b.className = "bk-time-btn py-2.5 rounded-xl bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high";
      });
      btn.className = "bk-time-btn py-2.5 rounded-xl bg-primary text-on-primary text-xs font-bold shadow-sm";
      syncBookingSummary();
    }

    function selectMode(mode, btn) {
      bkState.mode = mode;
      document.querySelectorAll(".bk-mode-btn").forEach((b) => {
        b.className = "bk-mode-btn h-11 rounded-xl bg-surface-container text-on-surface text-xs font-semibold";
      });
      btn.className = "bk-mode-btn h-11 rounded-xl bg-primary text-on-primary text-xs font-bold";
      syncBookingSummary();
    }

    function syncBookingSummary() {
      const dateVal = document.getElementById("bk-date")?.value || bkState.date || "Select Date";
      bkState.date = dateVal;
      document.getElementById("sum-service").textContent = bkState.service;
      document.getElementById("sum-hair").textContent = bkState.hair;
      document.getElementById("sum-length").textContent = bkState.length;
      document.getElementById("sum-datetime").textContent = `${dateVal} • ${bkState.time}`;
      document.getElementById("sum-mode").textContent = bkState.mode;
      document.getElementById("sum-deposit").textContent = bkState.deposit > 0 ? `$${bkState.deposit.toFixed(2)}` : "FREE";
      const submitLbl = document.getElementById("bk-submit-label");
      if (submitLbl) {
        submitLbl.textContent = bkState.deposit > 0 ? `Reserve & Pay $${bkState.deposit} Deposit` : "Confirm Free Appointment";
      }
    }

    function buildBookingWhatsAppUrl(name, phone, notes, ref = "") {
      const msg = [
        `Hello KenLuxe! I'd like to book an appointment${ref ? ` (Ref #${ref})` : ""}:`,
        `• Service: ${bkState.service}`,
        `• Hair / Texture: ${bkState.hair} (${bkState.length})`,
        `• Date & Time: ${bkState.date} at ${bkState.time} EST`,
        `• Mode: ${bkState.mode}`,
        `• Client: ${name || "Guest"} (${phone || "No phone"})`,
        notes ? `• Notes: ${notes}` : ""
      ].filter(Boolean).join("\n");
      return KenLuxe.getWhatsAppUrl(msg);
    }

    function bookViaWhatsApp() {
      const name = document.getElementById("bk-name").value.trim() || "KenLuxe Client";
      const phone = document.getElementById("bk-phone").value.trim() || "WhatsApp";
      const notes = document.getElementById("bk-notes").value.trim();
      window.open(buildBookingWhatsAppUrl(name, phone, notes), "_blank", "noopener");
    }
