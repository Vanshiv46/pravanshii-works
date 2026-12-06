// =========================
// THEME TOGGLE (dark / sky-blue light)
// =========================
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function paintToggle() {
    if (!themeToggle) return;
    themeToggle.textContent = root.getAttribute("data-theme") === "light" ? "☀" : "☾";
}
paintToggle();

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
        paintToggle();
    });
}


// =========================
// MOBILE MENU
// =========================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.textContent = open ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.textContent = "☰";
        })
    );
}


// =========================
// VIDEO MODAL
// =========================
const videoModal = document.getElementById("videoModal");
const expandedVideo = document.getElementById("expandedVideo");
const closeVideo = document.getElementById("closeVideo");
const videoCards = document.querySelectorAll("[data-video]");

if (videoModal && expandedVideo && closeVideo) {
    const openVideo = (card) => {
        expandedVideo.src = card.dataset.video;
        videoModal.classList.add("active");
        document.body.style.overflow = "hidden";
        expandedVideo.play().catch(() => { /* autoplay blocked; controls still work */ });
    };

    const closeModal = () => {
        videoModal.classList.remove("active");
        expandedVideo.pause();
        expandedVideo.removeAttribute("src");
        expandedVideo.load();
        document.body.style.overflow = "";
    };

    videoCards.forEach((card) => {
        card.addEventListener("click", () => openVideo(card));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openVideo(card);
            }
        });
    });

    closeVideo.addEventListener("click", closeModal);
    videoModal.addEventListener("click", (e) => { if (e.target === videoModal) closeModal(); });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && videoModal.classList.contains("active")) closeModal();
    });
}


// =========================
// SCROLL REVEAL
// =========================
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add("visible");
                    io.unobserve(en.target);
                }
            });
        },
        { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add("visible"));
}
