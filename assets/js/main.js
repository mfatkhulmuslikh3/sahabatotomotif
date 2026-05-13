/**
 * Sahabat Otomotif - Main JavaScript
 * Automotive Motorcycle Website
 * Optimized for PageSpeed
 */

(function () {
  "use strict";

  /* ---------- Utility: Throttle ---------- */
  function throttle(fn, delay) {
    let last = 0;
    return function () {
      const now = Date.now();
      if (now - last >= delay) {
        last = now;
        fn.apply(this, arguments);
      }
    };
  }

  /* ---------- Utility: Schedule non-critical work ---------- */
  const scheduleIdle = window.requestIdleCallback || function (cb) { setTimeout(cb, 1); };

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById("preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        setTimeout(() => preloader.remove(), 400);
      }, 200);
    });
  }

  /* ---------- Header Scroll Effect ---------- */
  const header = document.getElementById("header");
  function toggleHeaderScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  }
  window.addEventListener("scroll", throttle(toggleHeaderScroll, 100), { passive: true });
  toggleHeaderScroll();

  /* ---------- Mobile Navigation ---------- */
  const mobileNavToggle = document.querySelector(".mobile-nav-toggle");
  const navmenu = document.querySelector(".navmenu");

  function openMobileNav() {
    navmenu.classList.add("mobile-nav-active");
    mobileNavToggle.classList.add("active");
    mobileNavToggle.classList.replace("bi-list", "bi-x");
    let overlay = document.querySelector(".mobile-nav-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "mobile-nav-overlay";
      document.body.appendChild(overlay);
    }
    overlay.classList.add("active");
    overlay.addEventListener("click", closeMobileNav);
    document.body.style.overflow = "hidden";
  }

  function closeMobileNav() {
    navmenu.classList.remove("mobile-nav-active");
    mobileNavToggle.classList.remove("active");
    mobileNavToggle.classList.replace("bi-x", "bi-list");
    const overlay = document.querySelector(".mobile-nav-overlay");
    if (overlay) overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener("click", function (e) {
      e.preventDefault();
      if (navmenu.classList.contains("mobile-nav-active")) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  document.querySelectorAll(".navmenu .toggle-dropdown").forEach((el) => {
    el.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const parent = this.closest(".dropdown");
      if (parent) parent.classList.toggle("active");
    });
  });

  document.querySelectorAll(".navmenu a").forEach((link) => {
    link.addEventListener("click", function () {
      if (
        (navmenu.classList.contains("mobile-nav-active") &&
          !this.closest(".dropdown")) ||
        (this.getAttribute("href") && this.getAttribute("href").startsWith("#"))
      ) {
        closeMobileNav();
      }
    });
  });

  /* ---------- Scroll to Top ---------- */
  const scrollTopBtn = document.querySelector(".scroll-top");
  function toggleScrollTop() {
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("active", window.scrollY > 300);
    }
  }
  window.addEventListener("scroll", throttle(toggleScrollTop, 200), { passive: true });
  toggleScrollTop();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Active Nav Link on Scroll (throttled) ---------- */
  const cachedSections = [];
  function cacheSections() {
    document.querySelectorAll("section[id]").forEach((s) => {
      cachedSections.push({
        el: s,
        id: s.getAttribute("id"),
        top: s.offsetTop,
        height: s.offsetHeight,
      });
    });
  }

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    for (const section of cachedSections) {
      if (scrollPos >= section.top && scrollPos < section.top + section.height) {
        const link = document.querySelector(`.navmenu a[href="#${section.id}"]`);
        if (link && !link.classList.contains("active")) {
          document.querySelectorAll(".navmenu a.active").forEach((a) => a.classList.remove("active"));
          link.classList.add("active");
          const bottomNavItems = document.querySelectorAll(".bottom-nav-item:not(.wa-item)");
          bottomNavItems.forEach((item) => {
            if (item.getAttribute("href") === `#${section.id}`) {
              bottomNavItems.forEach((i) => i.classList.remove("active"));
              item.classList.add("active");
            }
          });
        }
        break;
      }
    }
  }
  window.addEventListener("scroll", throttle(updateActiveNav, 150), { passive: true });

  /* ---------- Smooth Scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = this.getAttribute("href");
      if (target === "#") return;
      const el = document.querySelector(target);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ---------- AOS Init (reduced for mobile) ---------- */
  function initAOS() {
    if (typeof AOS !== "undefined") {
      const isMobile = window.innerWidth < 768;
      AOS.init({
        duration: isMobile ? 400 : 600,
        easing: "ease-out",
        once: true,
        mirror: false,
        offset: isMobile ? 30 : 60,
        disable: false,
      });
    }
  }

  /* ---------- Swiper Init ---------- */
  function initSwipers() {
    document.querySelectorAll(".init-swiper").forEach((el) => {
      const configEl = el.querySelector(".swiper-config");
      if (configEl) {
        try {
          const config = JSON.parse(configEl.textContent.trim());
          new Swiper(el, config);
        } catch (e) {
          console.error("Swiper config error:", e);
        }
      }
    });
  }

  /* ---------- GLightbox Init ---------- */
  function initGLightbox() {
    if (typeof GLightbox !== "undefined") {
      GLightbox({ selector: ".glightbox" });
    }
  }

  /* ---------- PureCounter Init ---------- */
  function initPureCounter() {
    if (typeof PureCounter !== "undefined") {
      new PureCounter();
    }
  }

  /* ---------- Isotope Filter (Products) ---------- */
  function initIsotope() {
    document.querySelectorAll(".isotope-layout").forEach((layout) => {
      const container = layout.querySelector(".isotope-container");
      const filterContainer = layout.closest("section") || document;
      const filters = filterContainer.querySelectorAll(".product-filters li");

      if (!container || typeof Isotope === "undefined") return;

      let iso;

      if (typeof imagesLoaded !== "undefined") {
        imagesLoaded(container, function () {
          iso = new Isotope(container, {
            itemSelector: ".isotope-item",
            layoutMode: layout.getAttribute("data-layout") || "masonry",
            sortBy: layout.getAttribute("data-sort") || "original-order",
          });
        });
      } else {
        iso = new Isotope(container, {
          itemSelector: ".isotope-item",
          layoutMode: layout.getAttribute("data-layout") || "masonry",
        });
      }

      filters.forEach((filter) => {
        filter.addEventListener("click", function () {
          filters.forEach((f) => f.classList.remove("filter-active"));
          this.classList.add("filter-active");
          if (iso) {
            iso.arrange({ filter: this.getAttribute("data-filter") });
          }
        });
      });
    });
  }

  /* ---------- WhatsApp Form Handler ---------- */
  function initWhatsAppForms() {
    document.querySelectorAll(".wa-form").forEach((form) => {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const formData = new FormData(this);
        let message = "Halo Sahabat Otomotif! 👋\n\n";

        for (const [key, value] of formData.entries()) {
          if (value.trim()) {
            const label =
              this.querySelector(`[name="${key}"]`)
                ?.closest(".mb-3")
                ?.querySelector("label")?.textContent || key;
            message += `*${label}:* ${value}\n`;
          }
        }

        message += "\nTerima kasih!";
        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/6282211221909?text=${encoded}`, "_blank");
      });
    });
  }

  /* ---------- Init All on DOM Ready ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    /* Cache section positions after layout */
    cacheSections();

    /* Critical: AOS + Swiper (visible above fold or soon) */
    initAOS();
    initSwipers();
    initPureCounter();

    /* Non-critical: defer to idle */
    scheduleIdle(() => {
      initGLightbox();
      initIsotope();
      initWhatsAppForms();
    });

    /* Re-cache section positions after images load */
    window.addEventListener("load", () => {
      cachedSections.length = 0;
      cacheSections();
    });
  });
})();

