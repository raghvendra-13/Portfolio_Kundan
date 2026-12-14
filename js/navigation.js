/**
 * Navigation, Scroll-Spy, Sliding Pill & Mobile Drawer Subsystem
 * RAGHVENDRA.OS Navigation Engine
 */

import { soundFx } from "./audio.js";

export function initNavigation() {
  const wrapper = document.getElementById("navbar-wrapper");
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const activePill = document.getElementById("nav-active-pill");
  const sections = document.querySelectorAll("section[id]");
  const hamburger = document.getElementById("nav-hamburger");
  const navMenu = document.getElementById("nav-menu");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");

  if (!navbar) return;

  function moveActivePill(activeLink) {
    if (!activePill || !activeLink || window.innerWidth <= 768) return;
    const menuRect = navMenu.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const offsetLeft = linkRect.left - menuRect.left;
    activePill.style.width = `${linkRect.width}px`;
    activePill.style.transform = `translate3d(${offsetLeft - 3}px, 0, 0)`;
    activePill.style.opacity = "1";
  }

  function updateNavbarScrollState() {
    if (!wrapper) return;
    if (window.scrollY > 24) {
      wrapper.classList.add("scrolled");
    } else {
      wrapper.classList.remove("scrolled");
    }
  }

  // Scroll-Spy for active link tracking
  function updateActiveSection() {
    updateNavbarScrollState();

    const scrollY = window.scrollY + 180;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const isAtBottom = window.scrollY + windowHeight >= docHeight - 60;

    let currentSectionId = "hero";

    if (isAtBottom) {
      currentSectionId = "contact";
    } else {
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const sectionHeight = section.offsetHeight;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          currentSectionId = section.getAttribute("id");
        }
      });
    }

    let matchedLink = null;
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${currentSectionId}`) {
        link.classList.add("active");
        matchedLink = link;
      } else {
        link.classList.remove("active");
      }
    });

    if (matchedLink) {
      moveActivePill(matchedLink);
    }
  }

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      updateActiveSection();
      if (window.innerWidth > 768 && navMenu && navMenu.classList.contains("mobile-open")) {
        navMenu.classList.remove("mobile-open");
        if (hamburger) {
          hamburger.classList.remove("is-open");
          hamburger.setAttribute("aria-expanded", "false");
        }
      }
    },
    { passive: true }
  );

  // Position pill accurately once fonts finish loading
  requestAnimationFrame(updateActiveSection);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateActiveSection);
  }

  // Smooth scrolling for all internal hash links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#" || targetId === "#resume-placeholder") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        soundFx.playClick();
        targetEl.scrollIntoView({ behavior: "smooth" });
        if (navMenu && navMenu.classList.contains("mobile-open")) {
          navMenu.classList.remove("mobile-open");
          if (hamburger) {
            hamburger.classList.remove("is-open");
            hamburger.setAttribute("aria-expanded", "false");
          }
        }
      }
    });
  });

  // Mobile Hamburger Toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      soundFx.playClick();
      const isOpen = navMenu.classList.toggle("mobile-open");
      hamburger.classList.toggle("is-open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove("mobile-open");
        hamburger.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Sound Toggle Button
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      const enabled = soundFx.toggle();
      soundToggleBtn.innerHTML = enabled
        ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`
        : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;
      soundToggleBtn.style.color = enabled ? "var(--accent-cyan)" : "";
      soundToggleBtn.setAttribute("title", enabled ? "Audio Effects: ON" : "Audio Effects: OFF");
    });
  }

  // Reboot OS Button (Optional Easter Egg)
  const rebootBtn = document.getElementById("reboot-nav-btn");
  if (rebootBtn) {
    rebootBtn.addEventListener("click", () => {
      soundFx.playClick();
      if (window.replayBootAnimation) {
        window.replayBootAnimation();
      }
    });
  }
}
