/* =========================================
   KYLIE KAPLER PORTFOLIO
   SHARED JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // UPDATE THE COPYRIGHT YEAR
  document.querySelectorAll(".current-year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });


  // MOBILE NAVIGATION MENU
  const menuButton = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".side-nav");

  if (menuButton && siteNav) {
    menuButton.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("is-open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }


  // HORIZONTAL GALLERY SCROLL BUTTONS
  const gallery = document.querySelector(".gallery-viewport");

  document.querySelectorAll("[data-scroll]").forEach(function (button) {
    button.addEventListener("click", function () {

      if (!gallery) return;

      const direction = button.dataset.scroll === "right" ? 1 : -1;

      gallery.scrollBy({
        left: direction * Math.max(260, gallery.clientWidth * 0.75),
        behavior: "smooth"
      });

    });
  });


  // 12-IMAGE LIGHTBOX
  const dialog = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const caption = document.getElementById("lightboxCaption");
  const count = document.getElementById("lightboxCount");

  const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
  );

  let activeIndex = 0;
  let previousFocus = null;


  function showImage(index) {

    if (!dialog || !galleryItems.length) return;

    activeIndex = (index + galleryItems.length) % galleryItems.length;

    const item = galleryItems[activeIndex];
    const image = item.querySelector("img");
    const label = item.querySelector("span");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    caption.textContent = label
      ? label.textContent
      : image.alt;

    count.textContent =
      (activeIndex + 1) + " / " + galleryItems.length;
  }


  function openLightbox(index) {

    if (!dialog) return;

    previousFocus = document.activeElement;

    showImage(index);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    const closeButton = dialog.querySelector(".lightbox-close");

    if (closeButton) closeButton.focus();
  }


  function closeLightbox() {

    if (!dialog) return;

    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }

    if (previousFocus) {
      previousFocus.focus();
    }
  }


  galleryItems.forEach(function (item, index) {

    item.addEventListener("click", function () {
      openLightbox(index);
    });

  });


  if (dialog) {

    const closeButton = dialog.querySelector(".lightbox-close");
    const previousButton = dialog.querySelector(".lightbox-prev");
    const nextButton = dialog.querySelector(".lightbox-next");

    if (closeButton) {
      closeButton.addEventListener("click", closeLightbox);
    }

    if (previousButton) {
      previousButton.addEventListener("click", function () {
        showImage(activeIndex - 1);
      });
    }

    if (nextButton) {
      nextButton.addEventListener("click", function () {
        showImage(activeIndex + 1);
      });
    }

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        closeLightbox();
      }
    });

  }


  // LIGHTBOX KEYBOARD CONTROLS
  document.addEventListener("keydown", function (event) {

    if (!dialog || !dialog.open) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      showImage(activeIndex - 1);
    }

    if (event.key === "ArrowRight") {
      showImage(activeIndex + 1);
    }

  });


  // CONTACT FORM
  // Opens the visitor's email application with a prepared message.
  const form = document.getElementById("contactForm");

  if (form) {

    form.addEventListener("submit", function (event) {

      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      const status = document.getElementById("formMessage");

      // CHANGE THIS TO YOUR EMAIL ADDRESS
      const destination = "YOUR-EMAIL@example.com";


      if (!name || !email || !message) {
        status.textContent = "Please complete all required fields.";
        return;
      }


      if (destination === "kylie.kapler@gmail.com") {
        status.textContent =
          "Please add your email address in script.js before using this form.";
        return;
      }


      const subject = encodeURIComponent(
        "Portfolio message from " + name
      );

      const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
      );


      status.textContent =
        "Opening your email application. Please send the prepared message.";

      window.location.href =
        "mailto:" + destination +
        "?subject=" + subject +
        "&body=" + body;

    });

  }

});

/* =====================================
   AUTOMATIC COPYRIGHT YEAR
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const currentYear = new Date().getFullYear();

    document.querySelectorAll(".copyright-year").forEach(function (element) {
        element.textContent = currentYear;
    });

});