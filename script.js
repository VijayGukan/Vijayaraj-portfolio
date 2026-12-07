
// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Automatic Copyright Year
document.getElementById("year").textContent =
    new Date().getFullYear();

function hidePortfolioLoader() {
    const loader = document.getElementById("page-loader");

    if (loader) {
        loader.classList.add("loader-hidden");
    }
}

if (document.readyState === "complete") {
    hidePortfolioLoader();
} else {
    window.addEventListener("load", hidePortfolioLoader, {
        once: true
    });
}
