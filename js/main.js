/**
 * Application Entry & Orchestrator
 * RAGHVENDRA.OS Main Subsystem
 */

import { profileData } from "../data/profile.js";
import { initBackground } from "./background.js";
import { initFlowFieldBackground } from "./flow-field-bg.js";
import { initCustomCursor } from "./cursor.js";
import { init3DScene } from "./three-scene.js";
import { init3DCardTilt } from "./tilt3d.js";
import { initBootSequence } from "./boot.js";
import { initKineticText } from "./kinetic-text.js";
import { initBookShowcase } from "./book-showcase.js";
import { initHoloCard } from "./holo-card.js";
import { initBestsellerBooks } from "./bestseller-books.js";
import { initTerminal } from "./terminal.js";
import { initSkills } from "./skills.js";
import { initProjects } from "./projects.js";
import { initGithub } from "./github.js";
import { initNavigation } from "./navigation.js";
import { soundFx } from "./audio.js";
import { sendTransmission, recordVisitorPing, getBackendStatus } from "./firebase-service.js";

window.__sessionStartTime = Date.now();

async function initApp() {
  initFlowFieldBackground({
    variant: "flow-field",
    speed: 1.0,
    size: 1.0,
    length: 1.0,
    density: 1.0,
    opacity: 1.0,
    hue: 0,
    saturation: 1.0,
    brightness: 1.0
  }).then((ok) => {
    if (!ok) initBackground({ matrixOnly: false });
  });
  initBackground({ matrixOnly: true });
  initCustomCursor();
  init3DScene();
  init3DCardTilt();
  initBootSequence();

  initNavigation();
  initKineticText();
  initTerminal();
  initBookShowcase();
  initSkills();
  initProjects();
  initHoloCard({ variant: "ashen-one" });
  initBestsellerBooks();
  initGithub();

  renderProfileBindings();
  initScrollReveals();
  initTimelineProgress();
  initTelemetryClock();
  initVisitorTelemetry();
  setupCopyEmail();
  setupCodeSnippetCopy();
  setupResumeLinks();
  initContactTransmission();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

// Toast Notification Helper
function showToast(message) {
  const toast = document.getElementById("copy-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast.__timer);
  toast.__timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

// Staggered Scroll Reveal Observer
function initScrollReveals() {
  const revealElements = document.querySelectorAll(".reveal:not(.skill-card)");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
  );

  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("revealed");
    } else {
      observer.observe(el);
    }
  });
}

// Scroll-driven vertical timeline connecting line animation
function initTimelineProgress() {
  const wrapper = document.getElementById("experience-timeline-wrapper");
  const progressLine = document.getElementById("timeline-progress-line");
  if (!wrapper || !progressLine) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    progressLine.style.height = "100%";
    return;
  }

  function updateLine() {
    const rect = wrapper.getBoundingClientRect();
    const viewportTrigger = window.innerHeight * 0.72;
    const total = rect.height;
    if (total <= 0) return;

    const progressed = Math.max(0, Math.min(total, viewportTrigger - rect.top));
    const pct = (progressed / total) * 100;
    progressLine.style.height = `${pct.toFixed(1)}%`;
  }

  window.addEventListener("scroll", updateLine, { passive: true });
  window.addEventListener("resize", updateLine, { passive: true });
  updateLine();
}

// Live Local Clock & Uptime Counter in Footer
function initTelemetryClock() {
  const clockEl = document.getElementById("telemetry-clock");
  const uptimeEl = document.getElementById("telemetry-uptime");

  function update() {
    const now = new Date();
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    }

    if (uptimeEl) {
      const elapsedSec = Math.floor((Date.now() - window.__sessionStartTime) / 1000);
      const mins = Math.floor(elapsedSec / 60);
      const secs = elapsedSec % 60;
      uptimeEl.textContent = `${mins}m ${secs < 10 ? "0" : ""}${secs}s`;
    }
  }

  update();
  setInterval(update, 1000);
}

// Copy Email with Toast Feedback
function setupCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", () => {
    soundFx.playClick();
    const email = profileData.links.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(`Copied ${email} to clipboard`))
        .catch(() => showToast(`Email: ${email}`));
    } else {
      showToast(`Email: ${email}`);
    }
  });
}

// Copy engineer.py snippet button
function setupCodeSnippetCopy() {
  const btn = document.getElementById("copy-code-snippet-btn");
  const codeEl = document.getElementById("hero-code-block");
  if (!btn || !codeEl) return;

  btn.addEventListener("click", () => {
    soundFx.playClick();
    const cleanCode = codeEl.innerText.replace(/^\d{2}\s/gm, "");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cleanCode).then(() => {
        btn.textContent = "Copied!";
        showToast("Copied engineer.py to clipboard");
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1800);
      });
    }
  });
}

// Graceful Resume link handler (works seamlessly once resume PDF URL is added in profile.js)
function setupResumeLinks() {
  const resumeLinks = [
    document.getElementById("hero-btn-resume"),
    document.getElementById("download-resume-btn")
  ].filter(Boolean);

  resumeLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      soundFx.playClick();
      const url = profileData.links.resumeUrl;
      if (!url || url === "#resume-placeholder") {
        e.preventDefault();
        showToast("Add your resume PDF path in data/profile.js (links.resumeUrl)");
      }
    });
  });
}

// Render dynamic profile, timeline, and footer bindings
function renderProfileBindings() {
  // Status panel rows
  const statusContainer = document.getElementById("status-panel-rows");
  if (statusContainer) {
    statusContainer.innerHTML = profileData.currentStatus
      .map(
        (s) => `
        <div class="status-row">
          <span class="status-label">
            <span class="text-cyan font-mono">●</span>
            ${s.label}
          </span>
          <span class="status-arrow">→</span>
          <span class="status-value">${s.value}</span>
        </div>
      `
      )
      .join("");
  }

  // Philosophy pillars
  const pillarsContainer = document.getElementById("about-pillars");
  if (pillarsContainer) {
    pillarsContainer.innerHTML = profileData.philosophy
      .map(
        (p) => `
        <div class="pillar-item">
          <div class="pillar-title font-mono text-cyan">${p.title}</div>
          <div class="pillar-desc">${p.desc}</div>
        </div>
      `
      )
      .join("");
  }

  // Experience & Achievements Timeline
  const timelineContainer = document.getElementById("timeline-container");
  if (timelineContainer && Array.isArray(profileData.timeline)) {
    timelineContainer.innerHTML = profileData.timeline
      .map((item, idx) => {
        const tagsHtml = (item.highlights || [])
          .map((tag) => `<span class="timeline-tag">${tag}</span>`)
          .join("");

        return `
          <div class="timeline-item ${item.featured ? "is-featured" : ""} reveal delay-${(idx % 4) + 1}">
            <div class="timeline-node" aria-hidden="true"></div>
            <div class="glass-card timeline-card">
              <div class="card-shine"></div>
              <div class="timeline-meta">
                <span class="timeline-type">${item.type}</span>
                <span class="timeline-period">${item.period}</span>
              </div>
              <h3 class="timeline-title">${item.title}</h3>
              <div class="timeline-org">${item.organization}</div>
              <p class="timeline-desc">${item.description}</p>
              <div class="timeline-tags">${tagsHtml}</div>
              ${
                item.isPlaceholder
                  ? `<div class="editable-hint font-mono">Editable milestone: update achievement title &amp; year in <code>data/profile.js</code>.</div>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");
  }

  // Dynamic Links & Footer Year
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const closingEl = document.getElementById("footer-closing-statement");
  if (closingEl && profileData.footerQuote) {
    closingEl.textContent = profileData.footerQuote;
  }

  const emailDisplay = document.getElementById("contact-email-display");
  if (emailDisplay) {
    emailDisplay.textContent = profileData.links.email;
  }

  const linkTargets = [
    ["hero-btn-github", profileData.links.github],
    ["contact-btn-gh", profileData.links.github],
    ["footer-btn-github", profileData.links.github],
    ["hero-btn-linkedin", profileData.links.linkedin],
    ["contact-btn-linkedin", profileData.links.linkedin],
    ["footer-btn-linkedin", profileData.links.linkedin],
    ["hero-btn-resume", profileData.links.resumeUrl],
    ["download-resume-btn", profileData.links.resumeUrl],
    ["footer-btn-email", `mailto:${profileData.links.email}`]
  ];

  linkTargets.forEach(([id, href]) => {
    const el = document.getElementById(id);
    if (el && href) el.href = href;
  });
}

// Cloud Contact Transmission Form (Firebase Firestore + Demo Fallback)
function initContactTransmission() {
  const form = document.getElementById("transmission-form");
  const submitBtn = document.getElementById("tx-submit-btn");
  const badge = document.getElementById("tx-backend-badge");
  const hudStatusBadge = document.getElementById("tx-hud-status-badge");
  const feedbackBox = document.getElementById("hud-tx-feedback");
  const feedbackLog = document.getElementById("hud-tx-log");
  const feedbackStatus = document.getElementById("hud-tx-log-status");

  const status = getBackendStatus();
  if (badge) {
    badge.textContent = `BACKEND: ${status.mode}`;
  }
  if (hudStatusBadge && status.isConfigured) {
    hudStatusBadge.textContent = "FIREBASE LIVE";
    hudStatusBadge.classList.add("live");
  }

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    soundFx.playClick();

    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const message = form.message.value;

    if (feedbackBox) feedbackBox.style.display = "block";
    if (feedbackStatus) {
      feedbackStatus.textContent = "TRANSMITTING...";
      feedbackStatus.className = "text-cyan";
    }
    if (feedbackLog) {
      feedbackLog.innerHTML = `
        <div class="log-line text-cyan">&gt; [1/3] Validating message payload...</div>
        <div class="log-line text-cyan">&gt; [2/3] Connecting to transmission channel...</div>
      `;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      const btnText = submitBtn.querySelector(".btn-tx-text");
      if (btnText) btnText.textContent = "Sending...";
    }

    try {
      const result = await sendTransmission({ name, email, subject, message });
      soundFx.playChime();

      if (feedbackStatus) {
        feedbackStatus.textContent = "DELIVERED [200 OK]";
        feedbackStatus.className = "log-success";
      }

      if (feedbackLog) {
        feedbackLog.innerHTML += `
          <div class="log-line log-success">&gt; [3/3] Message confirmed! Packet ID: ${result.packetId}</div>
          <div class="log-line font-mono" style="opacity: 0.75; font-size: 0.72rem;">&gt; Timestamp: ${new Date(result.timestamp).toLocaleTimeString()}</div>
          ${
            result.mode === "DEMO_SIMULATION"
              ? `<div class="log-line log-warn" style="font-size: 0.72rem; margin-top: 4px;">&gt; ${result.note}</div>`
              : `<div class="log-line log-success" style="font-size: 0.72rem; margin-top: 4px;">&gt; Persisted to Google Cloud Firestore.</div>`
          }
        `;
      }

      setTimeout(() => {
        form.reset();
      }, 1800);
    } catch (err) {
      if (feedbackStatus) {
        feedbackStatus.textContent = "FAILED";
        feedbackStatus.className = "log-error";
      }
      if (feedbackLog) {
        feedbackLog.innerHTML += `
          <div class="log-line log-error">&gt; [ERROR] ${err.message || "Failed to send message."}</div>
        `;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        const btnText = submitBtn.querySelector(".btn-tx-text");
        if (btnText) btnText.textContent = "Send Message";
      }
    }
  });
}

// Global Visitor Telemetry Counter in Footer
async function initVisitorTelemetry() {
  const visitsEl = document.getElementById("telemetry-visits");
  if (!visitsEl) return;

  try {
    const result = await recordVisitorPing();
    if (result && result.count) {
      visitsEl.textContent = `${result.count.toLocaleString()}`;
    }
  } catch {
    visitsEl.textContent = "ONLINE";
  }
}
