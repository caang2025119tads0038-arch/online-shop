(function () {
    const STORAGE_KEY = "theme";
    const toggle = document.getElementById("theme-toggle");
    const label = document.getElementById("theme-label");

    if (!toggle) return;

    function applyTheme(theme) {
        const isDark = theme === "dark";
        document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
        toggle.checked = isDark;
        toggle.setAttribute("aria-checked", String(isDark));

        if (label) {
            label.textContent = isDark ? "Dark" : "Light";
        }
    }

    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(currentTheme);

    toggle.addEventListener("change", () => {
        const nextTheme = toggle.checked ? "dark" : "light";
        localStorage.setItem(STORAGE_KEY, nextTheme);
        applyTheme(nextTheme);
    });
})();