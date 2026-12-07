document.addEventListener("DOMContentLoaded", () => {
      KenLuxe.renderSharedChrome("about");
    });
    function openLightbox(src, caption) {
      document.getElementById("lightbox-img").src = src;
      document.getElementById("lightbox-caption").textContent = caption;
      const lb = document.getElementById("boutique-lightbox");
      lb.classList.remove("hidden");
      lb.classList.add("flex");
    }
    function closeLightbox() {
      const lb = document.getElementById("boutique-lightbox");
      lb.classList.add("hidden");
      lb.classList.remove("flex");
    }
