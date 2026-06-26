/* ─────────────────────────────────────────
   AURUM — main.js
───────────────────────────────────────── */

// ── Nav: scrolled state ──────────────────
const nav = document.getElementById("nav");
const onScroll = () => {
  nav.classList.toggle("scrolled", window.scrollY > 60);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ── Mobile menu ───────────────────────────
const menuBtn    = document.getElementById("menu-btn");
const navLinks   = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);
});

navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
  }
});

// Close on outside click
document.addEventListener("click", (e) => {
  if (!nav.contains(e.target)) {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
  }
});

// ── Intersection Observer: fade-in ────────
const fadeEls = document.querySelectorAll(
  ".room-card, .service-item, .story-card, .about__text, .about__visual, .stat, .rooms__header, .stories__header, .booking__inner"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

// Add base fade class and observe
fadeEls.forEach((el, i) => {
  el.style.opacity        = "0";
  el.style.transform      = "translateY(24px)";
  el.style.transition     = `opacity 0.7s ease ${i * 0.05}s, transform 0.7s ease ${i * 0.05}s`;
  observer.observe(el);
});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".is-visible, .room-card, .service-item, .story-card, .about__text, .about__visual").forEach((el) => {
    // reset; observer handles the reveal
  });
});

// Helper to mark visible
document.addEventListener("DOMContentLoaded", () => {
  const style = document.createElement("style");
  style.textContent = `.is-visible { opacity: 1 !important; transform: translateY(0) !important; }`;
  document.head.appendChild(style);
});

// ── Booking: set default dates ────────────
(function setDefaultDates() {
  const checkIn  = document.querySelector('input[type="date"]:nth-of-type(1)');
  const checkOut = document.querySelector('input[type="date"]:nth-of-type(2)');

  if (!checkIn || !checkOut) return;

  const today    = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const fmt = (d) => d.toISOString().split("T")[0];
  checkIn.value  = fmt(today);
  checkOut.value = fmt(tomorrow);

  checkIn.addEventListener("change", () => {
    const d = new Date(checkIn.value);
    d.setDate(d.getDate() + 1);
    checkOut.min   = fmt(d);
    if (new Date(checkOut.value) <= new Date(checkIn.value)) {
      checkOut.value = fmt(d);
    }
  });
})();

// ── Smooth anchor scroll ──────────────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
