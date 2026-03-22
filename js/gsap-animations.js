/**
 * GSAP Premium Animations — Aurora Dental
 * Thematic dental-clinic animations using GSAP + ScrollTrigger
 */

document.addEventListener("DOMContentLoaded", () => {
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  // ========================================================================
  // 0. PAGE LOAD CURTAIN REVEAL
  // ========================================================================
  const curtain = document.querySelector(".page-curtain");
  if (curtain) {
    const tl = gsap.timeline();
    tl.to(curtain, {
      yPercent: -100,
      duration: 0.8,
      ease: "power4.inOut",
      delay: 0.2,
    }).set(curtain, { display: "none" });
  }

  // ========================================================================
  // 1. HERO SECTION
  // ========================================================================
  const hero = document.querySelector(".hero");
  if (hero) {
    const heroBg = hero.querySelector(".hero-bg");
    const heroContent = hero.querySelector(".hero-content");

    // Parallax background on scroll
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }

    // Staggered hero text reveal
    if (heroContent) {
      const heroChildren = heroContent.children;
      gsap.fromTo(
        heroChildren,
        {
          y: 60,
          opacity: 0,
          filter: "blur(8px)",
        },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.15,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.6,
        }
      );
    }

    // Floating particles
    createFloatingParticles(hero);
  }

  // ========================================================================
  // 2. SECTION TITLES — Gold underline reveal
  // ========================================================================
  gsap.utils.toArray(".section-title").forEach((title) => {
    gsap.fromTo(
      title,
      {
        opacity: 0,
        y: 40,
        clipPath: "inset(0 0 100% 0)",
      },
      {
        opacity: 1,
        y: 0,
        clipPath: "inset(0 0 0% 0)",
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: title,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  });

  // ========================================================================
  // 3. CARDS — Staggered entrance
  // ========================================================================
  gsap.utils.toArray(".grid").forEach((grid) => {
    const cards = grid.querySelectorAll(".card, .doctor-card, .feature-card");
    if (cards.length === 0) return;

    gsap.fromTo(
      cards,
      {
        y: 50,
        opacity: 0,
        scale: 0.95,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: grid,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  });

  // ========================================================================
  // 4. IMAGE REVEALS — Smooth clip-path
  // ========================================================================
  gsap.utils.toArray("section img:not(.hero-bg)").forEach((img) => {
    gsap.fromTo(
      img,
      {
        clipPath: "inset(10% 10% 10% 10%)",
        scale: 1.08,
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: img,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  });

  // ========================================================================
  // 5. BUTTONS — Magnetic hover effect
  // ========================================================================
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, {
        x: x * 0.15,
        y: y * 0.15,
        duration: 0.3,
        ease: "power2.out",
      });
    });

    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
      });
    });
  });

  // ========================================================================
  // 6. NAVBAR — Enhanced scroll effect
  // ========================================================================
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    ScrollTrigger.create({
      start: "top -80",
      onUpdate: (self) => {
        if (self.direction === 1 && self.scroll() > 300) {
          gsap.to(navbar, {
            yPercent: -100,
            duration: 0.3,
            ease: "power2.in",
          });
        } else {
          gsap.to(navbar, {
            yPercent: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        }
      },
    });
  }

  // ========================================================================
  // 7. FORM — Smooth reveal
  // ========================================================================
  const formSection = document.querySelector("#consultation");
  if (formSection) {
    const formBox = formSection.querySelector(
      ".bg-white, [class*='bg-white']"
    );
    if (formBox) {
      gsap.fromTo(
        formBox,
        { x: 80, opacity: 0, rotateY: 5 },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formSection,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );
    }
  }

  // ========================================================================
  // 8. PRICE ROWS — Counter-like stagger
  // ========================================================================
  gsap.utils.toArray(".price-row").forEach((row, i) => {
    gsap.fromTo(
      row,
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        delay: i * 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: row,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      }
    );
  });

  // ========================================================================
  // 9. FOOTER — Staggered columns
  // ========================================================================
  const footer = document.querySelector(".footer");
  if (footer) {
    const footerCols = footer.querySelectorAll(".footer-grid > div");
    gsap.fromTo(
      footerCols,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footer,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  }

  // ========================================================================
  // 10. SMOOTH SCROLL PROGRESS INDICATOR
  // ========================================================================
  const progressBar = document.querySelector(".scroll-progress");
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        scrub: 0.3,
        start: "top top",
        end: "bottom bottom",
      },
    });
  }

  // ========================================================================
  // HELPER: Floating Particles
  // ========================================================================
  function createFloatingParticles(container) {
    const particlesWrapper = document.createElement("div");
    particlesWrapper.className = "hero-particles";
    particlesWrapper.style.cssText =
      "position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:5;overflow:hidden;";
    container.appendChild(particlesWrapper);

    for (let i = 0; i < 20; i++) {
      const p = document.createElement("div");
      const size = Math.random() * 4 + 2;
      p.style.cssText = `
        position:absolute;
        width:${size}px;
        height:${size}px;
        background:rgba(201,169,110,${Math.random() * 0.4 + 0.1});
        border-radius:50%;
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
      `;
      particlesWrapper.appendChild(p);

      gsap.to(p, {
        y: -150 - Math.random() * 200,
        x: (Math.random() - 0.5) * 100,
        opacity: 0,
        duration: 4 + Math.random() * 6,
        repeat: -1,
        delay: Math.random() * 5,
        ease: "none",
      });
    }
  }
});
