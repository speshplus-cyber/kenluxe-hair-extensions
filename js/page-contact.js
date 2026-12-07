let selectedTopic = "Lace Matching & Density";

    document.addEventListener("DOMContentLoaded", () => {
      KenLuxe.renderSharedChrome("contact");

      document.querySelectorAll(".topic-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          selectedTopic = chip.getAttribute("data-topic");
          document.querySelectorAll(".topic-chip").forEach((c) => {
            c.classList.remove("bg-primary", "text-on-primary", "shadow-sm", "font-semibold");
            c.classList.add("bg-surface-container", "text-on-surface-variant", "font-medium");
          });
          chip.classList.remove("bg-surface-container", "text-on-surface-variant", "font-medium");
          chip.classList.add("bg-primary", "text-on-primary", "shadow-sm", "font-semibold");
        });
      });

      document.getElementById("inquiryForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const inqName = document.getElementById("inq-name").value.trim();
        const inqEmail = document.getElementById("inq-email").value.trim();
        const inqPhone = document.getElementById("inq-phone").value.trim() || "Not provided";
        const inqMsg = document.getElementById("inq-msg").value.trim();
        try {
          const list = JSON.parse(localStorage.getItem("kenluxe_inquiries_v1") || "[]");
          list.unshift({
            id: "INQ-" + Date.now(),
            name: inqName,
            email: inqEmail,
            phone: inqPhone,
            topic: selectedTopic,
            message: inqMsg,
            date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            status: "New"
          });
          localStorage.setItem("kenluxe_inquiries_v1", JSON.stringify(list));
        } catch {}
        document.getElementById("inquiryForm").classList.add("hidden");
        document.getElementById("formSuccess").classList.remove("hidden");
        KenLuxe.showToast("Inquiry sent to kenluxehair@gmail.com!");
        await KenLuxe.sendEmailNotification(`New KenLuxe Concierge Inquiry: ${selectedTopic}`, {
          "Client Name": inqName,
          "Client Email": inqEmail,
          "Phone / WhatsApp": inqPhone,
          "Topic": selectedTopic,
          "Message": inqMsg
        });
      });
    });

    function sendViaWhatsApp() {
      const name = document.getElementById("inq-name").value.trim() || "Client";
      const msg = document.getElementById("inq-msg").value.trim() || "I would love personalized help selecting my KenLuxe hair.";
      const url = KenLuxe.getWhatsAppUrl(`Hello KenLuxe Concierge! My name is ${name}.\nTopic: ${selectedTopic}\nMessage: ${msg}`);
      window.open(url, "_blank", "noopener");
    }

    function resetInquiryForm() {
      document.getElementById("inquiryForm").reset();
      document.getElementById("inquiryForm").classList.remove("hidden");
      document.getElementById("formSuccess").classList.add("hidden");
    }
