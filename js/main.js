/**
 * Main Application Logic
 * Handles Scroll Events, Intersection Observers, and overall UI triggers.
 */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky Navbar
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }

  // 2. Scroll Reveal Animation using Intersection Observer
  const revealElements = document.querySelectorAll(".reveal, .reveal-up");

  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const revealOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach((el) => {
    revealOnScroll.observe(el);
  });

  // 3. Mobile Menu Toggle
  // Wait for the UI elements in HTML
  const mobileBtn = document.querySelector(".mobile-menu-btn");
  const mobileNav = document.querySelector(".nav-links");
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      // Very simple toggle logic
      if (mobileNav.style.display === "flex") {
        mobileNav.style.display = "none";
      } else {
        mobileNav.style.display = "flex";
        mobileNav.style.flexDirection = "column";
        mobileNav.style.position = "absolute";
        mobileNav.style.top = "100%";
        mobileNav.style.left = "0";
        mobileNav.style.right = "0";
        mobileNav.style.backgroundColor = "rgba(5,5,5,0.95)";
        mobileNav.style.padding = "2rem 0";
        mobileNav.style.backdropFilter = "blur(12px)";
      }
    });
  }

  // 4. Highlight Active Link
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.getAttribute("href") === currentPath) {
      link.style.color = "var(--color-white)";
      link.style.fontWeight = "500";
    }
  });
});
