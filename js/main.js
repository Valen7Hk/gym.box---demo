/* =========================
   SCROLL TOP
========================= */
const scrollTopBtn = document.getElementById("scrollTop");

if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("show", window.scrollY > 300);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* =========================
   MENU HAMBURGUESA MOBILE
========================= */
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
});

/* =========================
   HERO SLIDER (DESKTOP + MOBILE)
========================= */
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".hero-dots .dot");
const hero = document.getElementById("hero");

let currentSlide = 0;
let startX = null;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
}

/* --- DESKTOP DRAG --- */
document.addEventListener("mousedown", (e) => {
  startX = e.clientX;
});

document.addEventListener("mouseup", (e) => {
  if (startX === null) return;

  const diff = e.clientX - startX;

  if (diff < -50 && currentSlide < slides.length - 1) currentSlide++;
  if (diff > 50 && currentSlide > 0) currentSlide--;

  showSlide(currentSlide);
  startX = null;
});


/* --- MOBILE SWIPE --- */
if (hero) {
  hero.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });

  hero.addEventListener("touchend", (e) => {
    if (startX === null) return;

    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;

    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentSlide < slides.length - 1) currentSlide++;
      if (diff < 0 && currentSlide > 0) currentSlide--;
      showSlide(currentSlide);
    }

    startX = null;
  });
}