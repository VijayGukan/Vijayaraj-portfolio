
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}


// =====================================
// 2. AUTOMATIC COPYRIGHT YEAR
// =====================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// =====================================
// 3. VR PREMIUM LOADER
// =====================================

const loader = document.getElementById("loader");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

if (loader && progressBar && progressText) {

    document.body.classList.add("loading");

    const loadingTime = 5000;
    const startTime = Date.now();

    function updateLoader() {

        const elapsed = Date.now() - startTime;

        const progress = Math.min(
            (elapsed / loadingTime) * 100,
            100
        );

        progressBar.style.width = progress + "%";

        progressText.textContent =
            Math.floor(progress).toString().padStart(2, "0") + "%";

        if (elapsed < loadingTime) {

            requestAnimationFrame(updateLoader);

        } else {

            loader.classList.add("hide");
            document.body.classList.remove("loading");
            document.body.classList.add("intro-complete");

            setTimeout(function () {
                loader.style.display = "none";
            }, 900);
        }
    }

    requestAnimationFrame(updateLoader);

} else {
    document.body.classList.remove("loading");
}


// =====================================
// 4. SCROLL REVEAL EFFECT
// =====================================

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-content, " +
    ".education-card, " +
    ".skill-card, " +
    ".project-card, " +
    ".contact-card, " +
    ".contact-text, " +
    ".social-links"
);

revealElements.forEach((element, index) => {

    element.classList.add("reveal");

    if (
        element.matches(
            ".education-card, .skill-card, .project-card, .contact-card"
        )
    ) {
        element.classList.add(
            "reveal-delay-" + ((index % 3) + 1)
        );
    }
});

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("active");
    });

}


// =====================================
// 5. UNIVERSAL 3D CARD EFFECT
// =====================================

const interactiveCards = document.querySelectorAll(
    ".education-card, " +
    ".skill-card, " +
    ".project-card, " +
    ".contact-card"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const supportsMouse = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (!prefersReducedMotion && supportsMouse) {

    interactiveCards.forEach(card => {

        card.style.transformStyle = "preserve-3d";

        card.addEventListener("mousemove", function (event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform =
                `perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-6px)`;

            card.style.boxShadow =
                "0 20px 45px rgba(109, 40, 217, 0.22)";

        });

        card.addEventListener("mouseleave", function () {

            card.style.transform = "";
            card.style.boxShadow = "";

        });

    });

}


// =====================================
// 6. CONTACT BUTTON EFFECT
// =====================================

const contactButton = document.querySelector(".contact-button");

if (contactButton) {

    contactButton.addEventListener("mouseenter", function () {
        contactButton.style.transform = "translateY(-4px)";
    });

    contactButton.addEventListener("mouseleave", function () {
        contactButton.style.transform = "";
    });

}


// =====================================
// 7. PAGE LOADED
// =====================================

window.addEventListener("load", function () {
    document.body.classList.add("page-loaded");
});

// =====================================
// 8. DARK / LIGHT MODE TOGGLE
// =====================================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    const themeIcon = themeToggle.querySelector("i");

    // Apply selected theme
    function applyTheme(theme) {

        if (theme === "dark") {

            document.body.classList.add("dark-mode");

            if (themeIcon) {
                themeIcon.className = "fas fa-sun";
            }

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

        } else {

            document.body.classList.remove("dark-mode");

            if (themeIcon) {
                themeIcon.className = "fas fa-moon";
            }

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );
        }
    }

    // Load saved theme
    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "light";
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }

    applyTheme(savedTheme);

    // Toggle theme on button click
    themeToggle.addEventListener("click", function () {

        const isDark = document.body.classList.contains("dark-mode");

        const newTheme = isDark ? "light" : "dark";

        applyTheme(newTheme);

        try {
            localStorage.setItem("portfolio-theme", newTheme);
        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }

    });
}

// =====================================
// 9. PREMIUM TYPING ANIMATION
// =====================================

const typingText = document.getElementById("typing-text");

if (typingText) {

    const words = [
        "Web Developer",
        "Data Analytics Enthusiast",
        "Python Programmer",
        "Creative Thinker"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent =
            currentWord.substring(0, charIndex);

        let speed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {

            isDeleting = true;
            speed = 1500;

        } else if (isDeleting && charIndex === 0) {

            isDeleting = false;

            wordIndex = (wordIndex + 1) % words.length;

            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}


/* ===== SKILL NETWORK INTERACTION ===== */

const skillNodes = document.querySelectorAll(".network-node");

skillNodes.forEach((node) => {

    node.addEventListener("click", () => {

        // Remove previous selection
        skillNodes.forEach((item) => {
            item.classList.remove("active-node");
        });

        // Highlight selected skill
        node.classList.add("active-node");

        // Show selected skill name
        console.log("Selected Skill: " + node.textContent);

    });

});
