/**
 * Projects Section & Case-Study Modal Controller
 * RAGHVENDRA.OS Projects Engine
 */

import { projectsData } from "../data/projects.js";
import { soundFx } from "./audio.js";

export function initProjects() {
  const container = document.getElementById("projects-container");
  const modalOverlay = document.getElementById("project-modal-overlay");
  const modalContent = document.getElementById("project-modal-body");
  const modalTitle = document.getElementById("project-modal-title");
  const modalCloseBtn = document.getElementById("project-modal-close");
  const modalFooter = document.getElementById("project-modal-footer");

  if (!container) return;

  function renderProjects() {
    container.innerHTML = projectsData
      .map((proj, index) => {
        const techTags = proj.technologies
          .map((t) => `<span class="p-tech-tag">${t}</span>`)
          .join("");

        let visualContent = "";
        if (proj.image) {
          visualContent = `
            <img src="${proj.image}" alt="${proj.title} preview" loading="lazy" />
            <div class="project-img-overlay" aria-hidden="true"></div>
            <span class="project-visual-chip">${proj.category}</span>
          `;
        } else {
          visualContent = `
            <div class="project-lab-preview">
              <span class="font-mono text-cyan" style="font-size: 1rem; font-weight: 700; letter-spacing: 0.08em;">// ACTIVE_LAB</span>
              <span class="font-mono text-muted" style="font-size: 0.72rem;">Python • Full-Stack • Databases</span>
            </div>
            <span class="project-visual-chip">${proj.category}</span>
          `;
        }

        return `
        <article class="project-card reveal delay-${(index % 3) + 1}" data-id="${proj.id}">
          <div class="card-shine"></div>

          <div class="project-card-visual">
            ${visualContent}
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
            <button class="btn btn-cyber btn-sm open-modal-trigger" data-id="${proj.id}" type="button">
              <span>Case Study</span>
              <span class="font-mono arrow-glide">→</span>
            </button>

            ${
              proj.links.github
                ? `<a href="${proj.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                    <span>GitHub</span>
                    <span class="font-mono">↗</span>
                   </a>`
                : ""
            }

            ${
              proj.links.demo
                ? `<a href="${proj.links.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                    <span>Live Demo</span>
                    <span class="font-mono">↗</span>
                   </a>`
                : ""
            }
          </div>
        </article>
      `;
      })
      .join("");

    bindModalTriggers();
  }

  function openModal(projectId) {
    const project = projectsData.find((p) => p.id === projectId);
    if (!project || !modalOverlay) return;

    soundFx.playClick();

    modalTitle.innerHTML = `
      <span class="font-mono text-cyan" style="font-size: 0.9rem;">[CASE STUDY]</span>
      <span>${project.title}</span>
    `;

    const m = project.modalData;
    const archItems = m.architecture.map((item) => `<li>${item}</li>`).join("");
    const challengeItems = m.challenges.map((item) => `<li>${item}</li>`).join("");
    const techBadges = project.technologies
      .map((t) => `<span class="p-tech-tag">${t}</span>`)
      .join(" ");

    modalContent.innerHTML = `
      ${
        project.image
          ? `<div style="max-height: 240px; border-radius: 10px; overflow: hidden; border: 1px solid var(--border-subtle);">
               <img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;" />
             </div>`
          : ""
      }

      <div>
        <div class="modal-section-title">01 // OVERVIEW</div>
        <p class="modal-text">${m.overview}</p>
      </div>

      <div class="modal-ps-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 1rem;">
        <div style="background: rgba(8, 11, 18, 0.55); padding: 1.15rem; border-radius: 10px; border: 1px solid rgba(251, 113, 133, 0.2);">
          <div class="modal-section-title" style="color: var(--accent-red);">02 // PROBLEM</div>
          <p class="modal-text">${m.problem}</p>
        </div>
        <div style="background: rgba(8, 11, 18, 0.55); padding: 1.15rem; border-radius: 10px; border: 1px solid rgba(163, 255, 203, 0.22);">
          <div class="modal-section-title" style="color: var(--accent-highlight);">03 // SOLUTION</div>
          <p class="modal-text">${m.solution}</p>
        </div>
      </div>

      <div>
        <div class="modal-section-title">04 // ARCHITECTURE &amp; MODULES</div>
        <ul class="modal-list">${archItems}</ul>
      </div>

      <div>
        <div class="modal-section-title">05 // MY ROLE</div>
        <p class="modal-text">${m.myRole}</p>
      </div>

      <div>
        <div class="modal-section-title">06 // CHALLENGES &amp; LEARNINGS</div>
        <ul class="modal-list">${challengeItems}</ul>
        <p class="modal-text" style="margin-top: 0.75rem; color: var(--accent-cyan);"><strong>Key Takeaway:</strong> ${m.learnings}</p>
      </div>

      <div>
        <div class="modal-section-title">07 // TECHNOLOGIES</div>
        <div style="display: flex; flex-wrap: wrap; gap: 0.45rem; margin-top: 0.45rem;">${techBadges}</div>
      </div>
    `;

    modalFooter.innerHTML = `
      <span class="font-mono text-muted" style="font-size: 0.78rem;">Category: ${project.category}</span>
      <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
        ${
          project.links.demo
            ? `<a href="${project.links.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                <span>Live Demo</span>
                <span class="font-mono">↗</span>
               </a>`
            : ""
        }
        ${
          project.links.github
            ? `<a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-cyber btn-sm">
                <span>GitHub</span>
                <span class="font-mono">↗</span>
               </a>`
            : ""
        }
        <button class="btn btn-outline btn-sm close-modal-btn" type="button">Close</button>
      </div>
    `;

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";

    const footerClose = modalFooter.querySelector(".close-modal-btn");
    if (footerClose) {
      footerClose.addEventListener("click", closeModal);
    }
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
    soundFx.playClick();
  }

  function bindModalTriggers() {
    document.querySelectorAll(".open-modal-trigger").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openModal(btn.getAttribute("data-id"));
      });
    });

    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (!e.target.closest("a") && !e.target.closest("button")) {
          openModal(card.getAttribute("data-id"));
        }
      });
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });

  renderProjects();
}
