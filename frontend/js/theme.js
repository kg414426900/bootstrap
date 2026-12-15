/**
 * PROJECTVERSE — Theme Controller (Light / Dark Mode)
 * Persists preference in localStorage and syncs Bootstrap 5.3 [data-bs-theme].
 */
(function () {
  const STORAGE_KEY = "pv_theme";

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) {}

    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      const isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("title", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
      btn.innerHTML = isDark
        ? '<i class="bi bi-sun-fill text-warning"></i><span class="d-none d-xl-inline ms-1 small">Light</span>'
        : '<i class="bi bi-moon-stars-fill text-primary"></i><span class="d-none d-xl-inline ms-1 small">Dark</span>';
    }

    window.dispatchEvent(new CustomEvent("pv:themechange", { detail: { theme } }));
  }

  // Apply immediately on parse to avoid FOUC
  const initialTheme = getPreferredTheme();
  document.documentElement.setAttribute("data-bs-theme", initialTheme);

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(getPreferredTheme());
    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  });

  window.PVTheme = { applyTheme, getPreferredTheme };
})();
