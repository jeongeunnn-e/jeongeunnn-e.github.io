(function () {
  var storageKey = "preferred-theme";
  var root = document.documentElement;
  var toggle;

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getTheme() {
    return localStorage.getItem(storageKey) || getSystemTheme();
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    if (!toggle) return;
    var label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  function init() {
    toggle = document.querySelector(".theme-toggle");
    applyTheme(getTheme());
    if (!toggle) return;

    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(storageKey, next);
      applyTheme(next);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
