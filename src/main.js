(function () {
  "use strict";

  var DEFAULT_LANG = "en";
  var langButtons = document.querySelectorAll("[data-lang]");
  var i18nElements = document.querySelectorAll("[data-i18n]");
  var ariaElements = document.querySelectorAll("[data-i18n-aria]");
  var menuButton = document.querySelector(".menu-button");
  var navList = document.getElementById("section-list");

  function applyLanguage(lang) {
    var dict = translations[lang];
    if (!dict) {
      return;
    }
    document.documentElement.lang = lang;
    document.title = dict.title;
    var metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", dict.description);
    }
    i18nElements.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key in dict) {
        el.textContent = dict[key];
      }
    });
    ariaElements.forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (key in dict) {
        el.setAttribute("aria-label", dict[key]);
      }
    });
    langButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyLanguage(button.getAttribute("data-lang"));
    });
  });

  applyLanguage(DEFAULT_LANG);

  if (menuButton && navList) {
    menuButton.addEventListener("click", function () {
      var isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", isOpen ? "false" : "true");
      navList.classList.toggle("open", !isOpen);
    });
    navList.addEventListener("click", function (event) {
      if (event.target instanceof Element && event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        navList.classList.remove("open");
      }
    });
  }
})();
