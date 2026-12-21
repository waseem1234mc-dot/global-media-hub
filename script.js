// Global Media Hub - script.js
// Safe starter script for mobile menu, search, category filtering, and language UI state

(function () {
  "use strict";

  const STORAGE_KEY = "gmh_selected_language";

  function getSavedLanguage() {
    try {
      return localStorage.getItem(STORAGE_KEY) || "en";
    } catch (e) {
      return "en";
    }
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage errors on restricted browsers
    }
  }

  function initMobileMenu() {
    const toggleBtn =
      document.querySelector("[data-menu-toggle]") ||
      document.querySelector(".menu-toggle") ||
      document.querySelector(".hamburger") ||
      document.getElementById("menu-toggle");

    const navMenu =
      document.querySelector("[data-nav-menu]") ||
      document.querySelector(".nav-links") ||
      document.querySelector(".nav-menu") ||
      document.querySelector("header nav");

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      navMenu.classList.toggle("active", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function filterItems(queryText, activeCategory) {
    const q = (queryText || "").trim().toLowerCase();
    const cat = (activeCategory || "all").trim().toLowerCase();

    const cards = document.querySelectorAll(
      "[data-article-card], .article-card, .news-card, .post-card"
    );

    cards.forEach(function (card) {
      const cardText = card.textContent.toLowerCase();
      const cardCat = (card.getAttribute("data-category") || "all").toLowerCase();

      const matchesQuery = !q || cardText.includes(q);
      const matchesCategory = cat === "all" || cardCat === cat;

      card.style.display = matchesQuery && matchesCategory ? "" : "none";
    });
  }

  function initSearchAndCategories() {
    const searchInput =
      document.querySelector("[data-search-input]") ||
      document.getElementById("search-input") ||
      document.querySelector('input[type="search"]');

    const categoryButtons = document.querySelectorAll(
      "[data-category-btn], .category-btn, .filter-btn"
    );

    let currentCategory = "all";

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        filterItems(searchInput.value, currentCategory);
      });
    }

    if (categoryButtons.length > 0) {
      categoryButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          currentCategory = (btn.getAttribute("data-category") || "all").toLowerCase();

          categoryButtons.forEach(function (other) {
            other.classList.remove("active");
          });
          btn.classList.add("active");

          const currentQuery = searchInput ? searchInput.value : "";
          filterItems(currentQuery, currentCategory);
        });
      });
    }
  }

  function initLanguageSelector() {
    const selector =
      document.querySelector("[data-language-select]") ||
      document.getElementById("language-select");

    const savedLang = getSavedLanguage();
    document.documentElement.setAttribute("data-lang", savedLang);

    if (!selector) return;

    selector.value = savedLang;

    selector.addEventListener("change", function () {
      const selected = selector.value || "en";
      saveLanguage(selected);
      document.documentElement.setAttribute("data-lang", selected);
      document.documentElement.setAttribute(
        "dir",
        selected === "ur" ? "rtl" : "ltr"
      );

      // Note: Real automatic article translation is not active yet.
      const notice = document.getElementById("translation-status");
      if (notice) {
        notice.textContent =
          "Selected language: " +
          selected.toUpperCase() +
          " (automatic translation not connected yet)";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initSearchAndCategories();
    initLanguageSelector();
  });
})();
