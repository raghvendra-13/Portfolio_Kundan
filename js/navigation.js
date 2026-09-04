/**
 * Navigation, Scroll-Spy & Mobile Menu Subsystem
 * RAGHVENDRA.OS Navigation Engine
 */

import { soundFx } from "./audio.js";

export function initNavigation() {
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");
  const hamburger = document.getElementById("nav-hamburger");
  const navMenu = document.getElementById("nav-menu");
  const soundToggleBtn = document.getElementById("sound-toggle-btn");

  if (!navbar) return;

  // Scroll-Spy for active link tracking
  function updateActiveSection() {
    const scrollY = window.scrollY + 180;
    const windowHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const isAtBottom = window.scrollY + windowHeight >= docHeight - 60;

    let currentSectionId = null;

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

    if (currentSectionId) {
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === `#${currentSectionId}`) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }
  }

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", () => {
    updateActiveSection();
    if (window.innerWidth > 768 && navMenu && navMenu.classList.contains("mobile-open")) {
      navMenu.classList.remove("mobile-open");
    }
  }, { passive: true });
  updateActiveSection();

  // Smooth scroll & sound on click
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      soundFx.playClick();
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
          if (navMenu && navMenu.classList.contains("mobile-open")) {
            navMenu.classList.remove("mobile-open");
          }
        }
      }
    });
  });

  // Mobile Hamburger Toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      soundFx.playClick();
      navMenu.classList.toggle("mobile-open");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove("mobile-open");
      }
    });
  }

  // Sound Toggle Button
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      const enabled = soundFx.toggle();
      soundToggleBtn.innerHTML = enabled
        ? `<span class="font-mono text-cyan" style="font-size: 0.8rem;">🔊 ON</span>`
        : `<span class="font-mono text-muted" style="font-size: 0.8rem;">🔇 OFF</span>`;
      soundToggleBtn.setAttribute("title", enabled ? "Audio Effects: ON" : "Audio Effects: OFF");
    });
  }

  // Reboot OS Button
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
