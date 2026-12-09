const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
        nav.classList.toggle("is-open", !isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");
            nav.classList.remove("is-open");
        });
    });
}

const resultsImage = document.querySelector("#results-image");
const resultDots = document.querySelectorAll(".carousel-dot");
const previousResult = document.querySelector(".carousel-arrow-prev");
const nextResult = document.querySelector(".carousel-arrow-next");

const resultPhotos = [
    "Img/foto1.webp",
    "Img/foto2.webp",
    "Img/foto3.webp",
    "Img/foto4.png",
    "Img/foto5.png"
];

let resultIndex = 0;
let resultTimer;

function showResult(index) {
    if (!resultsImage) return;

    resultIndex = (index + resultPhotos.length) % resultPhotos.length;
    resultsImage.src = resultPhotos[resultIndex];

    resultDots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === resultIndex);
        if (dotIndex === resultIndex) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
}

function restartResultTimer() {
    window.clearInterval(resultTimer);
    resultTimer = window.setInterval(() => showResult(resultIndex + 1), 5000);
}

if (resultsImage) {
    previousResult?.addEventListener("click", () => {
        showResult(resultIndex - 1);
        restartResultTimer();
    });

    nextResult?.addEventListener("click", () => {
        showResult(resultIndex + 1);
        restartResultTimer();
    });

    resultDots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showResult(index);
            restartResultTimer();
        });
    });

    restartResultTimer();
}

const reviewsTrack = document.querySelector("#reviews-track");
const previousReview = document.querySelector(".reviews-arrow-prev");
const nextReview = document.querySelector(".reviews-arrow-next");

if (reviewsTrack && previousReview && nextReview) {
    const reviewCards = reviewsTrack.querySelectorAll(".review-card");

    function updateReviewArrows() {
        const maxScroll = reviewsTrack.scrollWidth - reviewsTrack.clientWidth;
        previousReview.disabled = reviewsTrack.scrollLeft <= 1;
        nextReview.disabled = maxScroll - reviewsTrack.scrollLeft <= 1;
    }

    function scrollReviews(direction) {
        const firstCard = reviewCards[0];
        if (!firstCard) return;

        const gap = parseFloat(window.getComputedStyle(reviewsTrack).gap) || 0;
        const distance = firstCard.getBoundingClientRect().width + gap;
        reviewsTrack.scrollBy({ left: distance * direction, behavior: "smooth" });
    }

    previousReview.addEventListener("click", () => scrollReviews(-1));
    nextReview.addEventListener("click", () => scrollReviews(1));
    reviewsTrack.addEventListener("scroll", updateReviewArrows, { passive: true });
    window.addEventListener("resize", updateReviewArrows);
    updateReviewArrows();
}