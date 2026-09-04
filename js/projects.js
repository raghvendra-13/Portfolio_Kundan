/**
 * Projects Section & 3D Interactive Modal Controller
 * RAGHVENDRA.OS Projects Engine
 */

import { projectsData } from "../data/projects.js";
import { soundFx } from "./audio.js";

export function initProjects() {
  const container = document.getElementById("projects-container");
  const modalOverlay = document.getElementById("project-modal-overlay");
  const modalContainer = document.getElementById("project-modal-container");
  const modalContent = document.getElementById("project-modal-body");
  const modalTitle = document.getElementById("project-modal-title");
  const modalCloseBtn = document.getElementById("project-modal-close");
  const modalFooter = document.getElementById("project-modal-footer");

  if (!container) return;

  // Render Project Cards
  function renderProjects() {
    container.innerHTML = projectsData
      .map((proj, index) => {
        const techTags = proj.technologies
          .map((t) => `<span class="p-tech-tag">${t}</span>`)
          .join("");

        // Visual icon based on type
        let visualSymbol = `&lt;OS/DEV&gt;`;
        if (proj.visualType === "healthcare") visualSymbol = `+ HEALTH.IO`;
        if (proj.visualType === "security") visualSymbol = `[SHIELD_SEC]`;
        if (proj.visualType === "lab") visualSymbol = `// ACTIVE_LAB`;

        return `
        <div class="project-card reveal delay-${(index % 3) + 1}" data-id="${proj.id}">
          <div class="card-shine"></div>
          
          <div class="project-card-visual">
            ${
              proj.image
                ? `<img src="${proj.image}" alt="${proj.title}" style="width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-md); opacity: 0.88;" />`
                : `<span class="font-mono text-cyan" style="font-size: 1.25rem; font-weight: 700; letter-spacing: 0.1em;">${visualSymbol}</span>`
            }
          </div>

          <div class="project-meta-bar">
            <span class="project-badge">${proj.badge}</span>
            <span class="project-status-dot">${proj.status}</span>
          </div>

          <h3 class="project-title">${proj.title}</h3>
          <p class="project-tagline">${proj.tagline}</p>

          <div class="project-tech-tags">
            ${techTags}
          </div>

          <div class="project-actions">
            <button class="btn btn-cyber btn-sm open-modal-trigger" data-id="${proj.id}">
              <span>Explore Details</span>
              <span class="font-mono">→</span>
            </button>

            ${
              proj.links.github
                ? `<a href="${proj.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                    <span>GitHub</span>
                    <span class="font-mono">↗</span>
                   </a>`
                : ""
            }
          </div>
        </div>
      `;
      })
      .join("");

    bind3DTilt();
    bindModalTriggers();
  }

  // 3D Parallax Tilt Physics on Hover
  function bind3DTilt() {
    // Disable on touch devices
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    const cards = document.querySelectorAll(".project-card");

    cards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        card.style.setProperty("--mouse-x", `${(x / rect.width) * 100}%`);
        card.style.setProperty("--mouse-y", `${(y / rect.height) * 100}%`);
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
      });
    });
  }

  // Modal Open & Populate
  function openModal(projectId) {
    const project = projectsData.find((p) => p.id === projectId);
    if (!project) return;

    soundFx.playClick();

    modalTitle.innerHTML = `
      <span class="font-mono text-cyan" style="font-size: 1rem;">[SYS.PROJECT]</span>
      <span>${project.title}</span>
    `;

    const m = project.modalData;

    const archItems = m.architecture
      .map((item) => `<li>${item}</li>`)
      .join("");

    const challengeItems = m.challenges
      .map((item) => `<li>${item}</li>`)
      .join("");

    const techBadges = project.technologies
      .map((t) => `<span class="p-tech-tag">${t}</span>`)
      .join(" ");

    modalContent.innerHTML = `
      ${
        project.image
          ? `<div style="max-height: 240px; border-radius: 8px; overflow: hidden; border: 1px solid var(--border-glass);">
               <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;" />
             </div>`
          : ""
      }

      <div>
        <div class="modal-section-title">01 // PROJECT OVERVIEW</div>
        <p class="modal-text">${m.overview}</p>
      </div>

      <div class="modal-ps-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 1.25rem;">
        <div style="background: rgba(0,0,0,0.3); padding: 1.25rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.05);">
          <div class="modal-section-title" style="color: #ef4444;">02 // PROBLEM STATEMENT</div>
          <p class="modal-text">${m.problem}</p>
        </div>
        <div style="background: rgba(0,0,0,0.3); padding: 1.25rem; border-radius: 8px; border: 1px solid rgba(0,242,254,0.15);">
          <div class="modal-section-title" style="color: #10b981;">03 // PROPOSED SOLUTION</div>
          <p class="modal-text">${m.solution}</p>
        </div>
      </div>

      <div>
        <div class="modal-section-title">04 // ARCHITECTURE & MODULES</div>
        <ul class="modal-list">${archItems}</ul>
      </div>

      <div>
        <div class="modal-section-title">05 // MY ROLE & RESPONSIBILITIES</div>
        <p class="modal-text">${m.myRole}</p>
      </div>

      <div>
        <div class="modal-section-title">06 // CHALLENGES & KEY LEARNINGS</div>
        <ul class="modal-list">${challengeItems}</ul>
        <p class="modal-text" style="margin-top: 0.75rem; color: var(--accent-cyan);"><strong>Key Takeaway:</strong> ${m.learnings}</p>
      </div>

      <div>
        <div class="modal-section-title">07 // STACK EMPLOYED</div>
        <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.5rem;">${techBadges}</div>
      </div>
    `;

    modalFooter.innerHTML = `
      <span class="font-mono text-muted" style="font-size: 0.78rem;">Category: ${project.category}</span>
      <div style="display: flex; gap: 0.75rem;">
        ${
          project.links.github
            ? `<a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-cyber btn-sm">
                <span>View on GitHub</span>
                <span class="font-mono">↗</span>
               </a>`
            : ""
        }
        <button class="btn btn-outline btn-sm close-modal-btn">Close</button>
      </div>
    `;

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";

    // Bind footer close
    const footerClose = modalFooter.querySelector(".close-modal-btn");
    if (footerClose) {
      footerClose.addEventListener("click", closeModal);
    }
  }

  function closeModal() {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
    soundFx.playClick();
  }

  function bindModalTriggers() {
    document.querySelectorAll(".open-modal-trigger").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-id");
        openModal(id);
      });
    });

    // Also clicking the card opens the modal
    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!e.target.closest("a") && !e.target.closest("button")) {
          const id = card.getAttribute("data-id");
          openModal(id);
        }
      });
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });

  renderProjects();
}
