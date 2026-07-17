const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("night-mode");
    themeToggle.setAttribute("aria-label", "Turn off dark mode");
    themeToggle.setAttribute("aria-pressed", "true");
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("night-mode");

    const isNightMode = document.body.classList.contains("night-mode");
    themeToggle.setAttribute("aria-label", isNightMode ? "Turn off dark mode" : "Turn on dark mode");
    themeToggle.setAttribute("aria-pressed", isNightMode);
    localStorage.setItem("theme", isNightMode ? "dark" : "light");
});

menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("is-open");

    const isMenuOpen = siteNav.classList.contains("is-open");
    menuToggle.setAttribute("aria-expanded", isMenuOpen);
    menuToggle.setAttribute("aria-label", isMenuOpen ? "Close menu" : "Open menu");
});

siteNav.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
});
