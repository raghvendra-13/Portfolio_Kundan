/**
 * Application Entry & Orchestrator
 * RAGHVENDRA.OS Main Subsystem
 */

import { profileData } from "../data/profile.js";
import { initBackground } from "./background.js";
import { initCustomCursor } from "./cursor.js";
import { initBootSequence } from "./boot.js";
import { initTerminal } from "./terminal.js";
import { initSkills } from "./skills.js";
import { initProjects } from "./projects.js";
import { initGithub } from "./github.js";
import { initNavigation } from "./navigation.js";
import { soundFx } from "./audio.js";
import { sendTransmission, recordVisitorPing, getBackendStatus } from "./firebase-service.js";

// Session start timestamp for uptime counter
window.__sessionStartTime = Date.now();

function initApp() {
  // 1. Initialize Canvas Background & Cursor
  initBackground();
  initCustomCursor();

  // 2. Initialize Boot Sequence
  initBootSequence();

  // 3. Initialize Interactive Modules
  initNavigation();
  initTerminal();
  initSkills();
  initProjects();
  initGithub();

  // 4. Initialize Scroll Reveal System
  initScrollReveals();

  // 5. Initialize Live System Telemetry in Footer
  initTelemetryClock();
  initVisitorTelemetry();

  // 6. Setup Copy Email & Toast feedback
  setupCopyEmail();

  // 7. Render dynamic profile info
  renderProfileBindings();

  // 8. Initialize Cyber Transmission Form & Firebase Cloud Backend
  initContactTransmission();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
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
    { threshold: 0.05, rootMargin: "0px 0px 50px 0px" }
  );

  revealElements.forEach((el) => {
    // Check if already in viewport
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("revealed");
    } else {
      observer.observe(el);
    }
  });
}

// Live Local Clock & Uptime Counter in Footer
function initTelemetryClock() {
  const clockEl = document.getElementById("telemetry-clock");
  const uptimeEl = document.getElementById("telemetry-uptime");

  function update() {
    const now = new Date();
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }

    if (uptimeEl) {
      const elapsedSec = Math.floor((Date.now() - window.__sessionStartTime) / 1000);
      const mins = Math.floor(elapsedSec / 60);
      const secs = elapsedSec % 60;
      uptimeEl.textContent = `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
    }
  }

  update();
  setInterval(update, 1000);
}

// Copy Email with Toast Feedback
function setupCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("copy-toast");

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      soundFx.playClick();
      const email = profileData.links.email;
      navigator.clipboard.writeText(email).then(() => {
        if (toast) {
          toast.textContent = `Copied ${email} to clipboard!`;
          toast.classList.add("show");
          setTimeout(() => {
            toast.classList.remove("show");
          }, 2800);
        }
      }).catch(() => {
        if (toast) {
          toast.textContent = `Email: ${email}`;
          toast.classList.add("show");
          setTimeout(() => toast.classList.remove("show"), 2800);
        }
      });
    });
  }
}

// Render dynamic profile elements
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

  // Achievement card
  const achContainer = document.getElementById("achievement-content");
  if (achContainer) {
    const ach = profileData.achievement;
    achContainer.innerHTML = `
      <div class="achievement-header">
        <div class="achievement-icon-crest">
          <span class="font-mono">★</span>
        </div>
        <div>
          <div class="achievement-category">${ach.category}</div>
          <div class="achievement-title-field">${ach.title}</div>
        </div>
      </div>

      <p class="modal-text" style="margin-top: 0.75rem;">${ach.description}</p>

      <div class="achievement-details-grid">
        <div class="ach-field">
          <span class="ach-field-label">Achievement</span>
          <span class="ach-field-val text-cyan">${ach.title}</span>
        </div>
        <div class="ach-field">
          <span class="ach-field-label">Recognition</span>
          <span class="ach-field-val">${ach.recognition}</span>
        </div>
        <div class="ach-field">
          <span class="ach-field-label">Year</span>
          <span class="ach-field-val">${ach.year}</span>
        </div>
      </div>

      <div class="editable-hint">
        💡 <strong>Editable Placeholder:</strong> You can update this achievement title and year directly in <code>data/profile.js</code>.
      </div>
    `;
  }

  // Dynamic link bindings for Socials & Resume
  const linkedinBtn = document.getElementById("contact-btn-linkedin");
  if (linkedinBtn && profileData.links.linkedin) {
    linkedinBtn.href = profileData.links.linkedin;
  }

  const heroGhBtn = document.getElementById("hero-btn-github");
  if (heroGhBtn && profileData.links.github) {
    heroGhBtn.href = profileData.links.github;
  }

  const contactGhBtn = document.getElementById("contact-btn-gh");
  if (contactGhBtn && profileData.links.github) {
    contactGhBtn.href = profileData.links.github;
  }

  const resumeBtn = document.getElementById("download-resume-btn");
  if (resumeBtn && profileData.links.resumeUrl) {
    resumeBtn.href = profileData.links.resumeUrl;
  }
}

// 8. Transmission Form & Cloud Firebase Integration
function initContactTransmission() {
  const form = document.getElementById("transmission-form");
  const submitBtn = document.getElementById("tx-submit-btn");
  const badge = document.getElementById("tx-backend-badge");
  const hudStatusBadge = document.getElementById("tx-hud-status-badge");
  const feedbackBox = document.getElementById("hud-tx-feedback");
  const feedbackLog = document.getElementById("hud-tx-log");
  const feedbackStatus = document.getElementById("hud-tx-log-status");

  // Update backend status indicator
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

    // Reset log and show feedback console
    if (feedbackBox) feedbackBox.style.display = "block";
    if (feedbackStatus) {
      feedbackStatus.textContent = "TRANSMITTING...";
      feedbackStatus.className = "text-cyan";
    }
    if (feedbackLog) {
      feedbackLog.innerHTML = `
        <div class="log-line text-cyan">&gt; [1/3] Encrypting transmission payload...</div>
        <div class="log-line text-cyan">&gt; [2/3] Establishing handshake with cloud telemetry...</div>
      `;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      const btnText = submitBtn.querySelector(".btn-tx-text");
      if (btnText) btnText.textContent = "TRANSMITTING...";
    }

    try {
      const result = await sendTransmission({ name, email, subject, message });

      soundFx.playChime();

      if (feedbackStatus) {
        feedbackStatus.textContent = "TRANSMITTED [200 OK]";
        feedbackStatus.className = "log-success";
      }

      if (feedbackLog) {
        feedbackLog.innerHTML += `
          <div class="log-line log-success">&gt; [3/3] Transmission confirmed! Packet ID: ${result.packetId}</div>
          <div class="log-line font-mono" style="color: rgba(255,255,255,0.7); font-size: 0.72rem;">&gt; Timestamp: ${new Date(result.timestamp).toLocaleTimeString()} | Status: Logged</div>
          ${result.mode === "DEMO_SIMULATION" 
            ? `<div class="log-line log-warn" style="font-size: 0.72rem; margin-top: 4px;">&gt; ⚡ ${result.note}</div>` 
            : `<div class="log-line log-success" style="font-size: 0.72rem; margin-top: 4px;">&gt; 🚀 Persisted to Google Cloud Firestore. Raghvendra will review your message.</div>`}
        `;
      }

      // Reset form after a pleasant interval
      setTimeout(() => {
        form.reset();
      }, 2000);

    } catch (err) {
      if (feedbackStatus) {
        feedbackStatus.textContent = "TRANSMISSION FAILED";
        feedbackStatus.className = "log-error";
      }
      if (feedbackLog) {
        feedbackLog.innerHTML += `
          <div class="log-line log-error">&gt; [ERROR] ${err.message || "Failed to transmit packet."}</div>
          <div class="log-line text-muted">&gt; Please verify input fields or connect directly via email.</div>
        `;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        const btnText = submitBtn.querySelector(".btn-tx-text");
        if (btnText) btnText.textContent = "TRANSMIT PACKET";
      }
    }
  });
}

// 9. Global Visitor Telemetry Counter in Footer
async function initVisitorTelemetry() {
  const visitsEl = document.getElementById("telemetry-visits");
  if (!visitsEl) return;

  try {
    const result = await recordVisitorPing();
    if (result && result.count) {
      visitsEl.textContent = `${result.count.toLocaleString()} PINGS`;
    }
  } catch {
    visitsEl.textContent = "ONLINE";
  }
}

