document.addEventListener("DOMContentLoaded", function() {

    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    const closeMenu = document.getElementById("close-menu");

    menuToggle.addEventListener("click", function() {
        mobileMenu.classList.add("active");
    });

    closeMenu.addEventListener("click", function() {
        mobileMenu.classList.remove("active");
    });

});



// ================= HERO SLIDER =================
window.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".hero-slide");
    let current = 0;

    function showNextSlide() {

        slides[current].classList.remove("active");

        current++;
        if (current >= slides.length) {
            current = 0;
        }

        slides[current].classList.add("active");
    }

    setInterval(showNextSlide, 6000); // 6 seconds for premium feel

});

// ================= SERVICES SLIDER =================
// ================= SERVICES SLIDER =================

let currentSlide = 0;

const slidesContainer = document.querySelector(".slides");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const totalSlides = slides.length;

function updateSlider() {
    if (!slidesContainer) return;

    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));
    if (dots[currentSlide]) {
        dots[currentSlide].classList.add("active");
    }
}

function nextSlide() {
    currentSlide++;
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }
    updateSlider();
}

function prevSlide() {
    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }
    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}


function showTab(index) {

    const tabs = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => tab.classList.remove("active"));
    contents.forEach(content => content.classList.remove("active"));

    tabs[index].classList.add("active");
    contents[index].classList.add("active");
}


const cards = document.querySelectorAll('.testimonial-card');

function updateActiveCard() {
    let center = window.innerWidth / 2;

    cards.forEach(card => {
        let rect = card.getBoundingClientRect();
        let cardCenter = rect.left + rect.width / 2;

        if (Math.abs(center - cardCenter) < rect.width / 2) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
}

setInterval(updateActiveCard, 200);



document.addEventListener("DOMContentLoaded", function () {

    const currentPath = window.location.pathname;
    const currentPage = currentPath.substring(currentPath.lastIndexOf('/') + 1);

    document.querySelectorAll(".nav-links a, .mobile-links a").forEach(link => {

        const linkPage = link.getAttribute("href");

        // Remove active first
        link.classList.remove("active");

        // Exact match only
        if (linkPage === currentPage) {
            link.classList.add("active");
        }

        // Special case: if homepage
        if (currentPage === "" && linkPage === "index.html") {
            link.classList.add("active");
        }

    });

});
