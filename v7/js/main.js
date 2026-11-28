/**
 * ============================================================================
 * PUSHPAMANGALAM GOLD & DIAMONDS — INTERACTIVE BEHAVIOUR & CONFIG HYDRATION
 * ============================================================================
 * Automatically binds real business data from js/config.js to HTML elements
 * marked with data-* attributes (including both Cherthala & Mannancherry
 * showroom locations), powers the mobile drawer menu, sticky header shadow,
 * active section nav highlight, and subtle scroll-reveal motion.
 * ============================================================================
 */

(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};

  function buildWhatsAppUrl(customMessage) {
    const number = (cfg.whatsappNumber || "919800000000").replace(/[^\d]/g, "");
    const message =
      customMessage ||
      cfg.whatsappDefaultMessage ||
      "Namaskaram! I would like to enquire about Pushpamangalam Gold & Diamonds.";
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }

  function hydrateBranch(prefix, branch) {
    if (!branch) return;

    if (branch.address) {
      document.querySelectorAll(`[data-${prefix}-address]`).forEach((el) => {
        el.textContent = branch.address;
      });
    }
    if (branch.phoneHref) {
      document.querySelectorAll(`[data-${prefix}-phone-href]`).forEach((el) => {
        el.setAttribute("href", branch.phoneHref);
      });
    }
    if (branch.phoneDisplay) {
      document.querySelectorAll(`[data-${prefix}-phone-display]`).forEach((el) => {
        el.textContent = branch.phoneDisplay;
      });
    }
    if (branch.hours) {
      document.querySelectorAll(`[data-${prefix}-hours]`).forEach((el) => {
        el.textContent = branch.hours;
      });
    }
    if (branch.note) {
      document.querySelectorAll(`[data-${prefix}-note]`).forEach((el) => {
        el.textContent = branch.note;
      });
    }
    if (branch.directionsUrl) {
      document.querySelectorAll(`[data-${prefix}-directions]`).forEach((el) => {
        el.setAttribute("href", branch.directionsUrl);
      });
    }
    if (branch.mapEmbedUrl) {
      document.querySelectorAll(`[data-${prefix}-map-embed]`).forEach((el) => {
        if (el.getAttribute("src") !== branch.mapEmbedUrl) {
          el.setAttribute("src", branch.mapEmbedUrl);
        }
      });
    }
  }

  function hydrateSiteConfig() {
    // 1. Primary phone numbers & tel: links
    document.querySelectorAll("[data-phone-href]").forEach((el) => {
      if (cfg.phoneHref) el.setAttribute("href", cfg.phoneHref);
    });
    document.querySelectorAll("[data-phone-display]").forEach((el) => {
      if (cfg.phoneDisplay) el.textContent = cfg.phoneDisplay;
    });

    // 2. General, collection-specific & branch-specific WhatsApp links
    document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
      const category = el.getAttribute("data-whatsapp-category");
      const branch = el.getAttribute("data-whatsapp-branch");
      let customMsg = el.getAttribute("data-whatsapp-message") || cfg.whatsappDefaultMessage;

      if (category) {
        customMsg = `Namaskaram Pushpamangalam Gold & Diamonds! I would like to enquire about your "${category}" collection.`;
      } else if (branch) {
        customMsg = `Namaskaram Pushpamangalam Gold & Diamonds! I would like to enquire about visiting your ${branch}.`;
      }

      el.setAttribute("href", buildWhatsAppUrl(customMsg));
    });

    // 3. Hydrate BOTH Cherthala & Mannancherry branch cards, maps & links
    hydrateBranch("cherthala", cfg.cherthalaShowroom);
    hydrateBranch("mannancherry", cfg.mannancherryBranch);

    // 4. Social links
    if (cfg.social) {
      document.querySelectorAll("[data-social]").forEach((el) => {
        const key = el.getAttribute("data-social");
        if (cfg.social[key]) {
          el.setAttribute("href", cfg.social[key]);
        }
      });
    }

    // 5. Auto-update copyright year
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  function initMobileNav() {
    const openBtn = document.getElementById("mobile-menu-open");
    const closeBtn = document.getElementById("mobile-menu-close");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-drawer-backdrop");

    if (!openBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("nav-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    }

    openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
        openBtn.focus();
      }
    });
  }

  function initScrollEffects() {
    const header = document.getElementById("site-header");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute("href");
        return id && id.startsWith("#") ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    function onScroll() {
      const scrollY = window.scrollY;
      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 12);
      }

      let currentId = "";
      const offset = 150;
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop - offset) {
          currentId = `#${sec.id}`;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === currentId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateSiteConfig();
    initMobileNav();
    initScrollEffects();
    initScrollReveal();
  });
})();
