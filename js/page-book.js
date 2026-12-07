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

      document.getElementById("booking-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("bk-name").value.trim();
        const phone = document.getElementById("bk-phone").value.trim();
        const email = document.getElementById("bk-email").value.trim() || "Not provided";
        const notes = document.getElementById("bk-notes").value.trim();
        const ref = "BK-" + Math.floor(10000 + Math.random() * 89999);

        const bookingRecord = {
          id: ref,
          name,
          phone,
          email,
          topic: `Booking: ${bkState.service}`,
          message: `Hair: ${bkState.hair} (${bkState.length}) • Date: ${bkState.date} at ${bkState.time} • Mode: ${bkState.mode}${notes ? " • Notes: " + notes : ""}`,
          date: `${bkState.date} ${bkState.time}`,
          status: "Confirmed"
        };

        try {
          const bookings = JSON.parse(localStorage.getItem("kenluxe_bookings_v1") || "[]");
          bookings.unshift(bookingRecord);
          localStorage.setItem("kenluxe_bookings_v1", JSON.stringify(bookings));

          // Also push into inquiries list so admin sees all bookings immediately
          const inqs = JSON.parse(localStorage.getItem("kenluxe_inquiries_v1") || "[]");
          inqs.unshift(bookingRecord);
          localStorage.setItem("kenluxe_inquiries_v1", JSON.stringify(inqs));
        } catch {}

        document.getElementById("bk-conf-code").textContent = `REF #${ref}`;
        document.getElementById("bk-conf-msg").textContent = `Thank you, ${name}! Your ${bkState.service} slot is reserved for ${bkState.date} at ${bkState.time}.`;
        document.getElementById("bk-conf-details").innerHTML = `
          <div class="flex justify-between"><span class="text-on-surface-variant">Service</span><span class="font-bold">${bkState.service}</span></div>
          <div class="flex justify-between"><span class="text-on-surface-variant">Hair / Length</span><span class="font-bold">${bkState.hair} (${bkState.length})</span></div>
          <div class="flex justify-between"><span class="text-on-surface-variant">When</span><span class="font-bold">${bkState.date} • ${bkState.time}</span></div>
          <div class="flex justify-between"><span class="text-on-surface-variant">Mode</span><span class="font-bold">${bkState.mode}</span></div>
        `;
        const waConfBtn = document.getElementById("bk-conf-wa");
        if (waConfBtn) waConfBtn.onclick = () => window.open(buildBookingWhatsAppUrl(name, phone, notes, ref), "_blank", "noopener,noreferrer");

        const modal = document.getElementById("bookingSuccessModal");
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        KenLuxe.showToast("Appointment reserved & emailed!");
        await KenLuxe.sendEmailNotification(`New KenLuxe Appointment #${ref} — ${bkState.service}`, {
          "Booking Ref": ref,
          "Client Name": name,
          "Phone / WhatsApp": phone,
          "Client Email": email,
          "Service": bkState.service,
          "Hair / Length": `${bkState.hair} (${bkState.length})`,
          "Appointment Date & Time": `${bkState.date} at ${bkState.time}`,
          "Mode": bkState.mode,
          "Notes": notes || "None"
        });
      });
    });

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
