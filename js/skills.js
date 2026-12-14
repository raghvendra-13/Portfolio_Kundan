/**
 * Skills Visualizer & Category Filter Subsystem
 * RAGHVENDRA.OS Skills Engine
 */

import { skillsData, skillCategories } from "../data/skills.js";
import { soundFx } from "./audio.js";

const SKILL_ICONS = {
  python: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c-2.5 0-4.5 1-4.5 3v2.5h4.5v1H6c-2 0-3.5 1.5-3.5 4s1.5 4 3.5 4h2v-2.5c0-1.8 1.5-3 3.5-3h4c1.5 0 2.5-1 2.5-2.5V5c0-2-2-3-6-3z"></path><path d="M12 22c2.5 0 4.5-1 4.5-3v-2.5H12v-1h6c2 0 3.5-1.5 3.5-4s-1.5-4-3.5-4h-2v2.5c0 1.8-1.5 3-3.5 3h-4c-1.5 0-2.5 1-2.5 2.5V19c0 2 2 3 6 3z"></path></svg>`,
  java: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"></path><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path><line x1="6" y1="2" x2="6" y2="4"></line><line x1="10" y1="2" x2="10" y2="4"></line><line x1="14" y1="2" x2="14" y2="4"></line></svg>`,
  html: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  css: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path></svg>`,
  javascript: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
  database: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5V19A9 3 0 0 0 21 19V5"></path><path d="M3 12A9 3 0 0 0 21 12"></path></svg>`,
  git: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>`,
  github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
  problem: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
};

export function initSkills() {
  const container = document.getElementById("skills-container");
  const filterBar = document.getElementById("skills-filter-bar");
  if (!container || !filterBar) return;

  filterBar.innerHTML = skillCategories
    .map(
      (cat, i) => `
      <button class="filter-btn ${i === 0 ? "active" : ""}" data-category="${cat.id}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
        ${cat.label}
      </button>
    `
    )
    .join("");

  function renderSkills(category = "all") {
    const filtered =
      category === "all"
        ? skillsData
        : skillsData.filter((s) => s.category === category);

    container.innerHTML = filtered
      .map((skill, index) => {
        let dotsHtml = "";
        for (let i = 1; i <= skill.maxLevel; i++) {
          dotsHtml += `<div class="dot-unit" data-fill="${i <= skill.level ? "true" : "false"}"></div>`;
        }

        const tagsHtml = skill.tags
          .map((t) => `<span class="skill-pill">${t}</span>`)
          .join("");

        const iconSvg = SKILL_ICONS[skill.icon] || SKILL_ICONS.html;

        return `
        <div class="skill-card ${skill.featured ? "skill-featured" : ""} reveal" style="transition-delay: ${index * 0.04}s">
          <div class="card-shine"></div>
          ${skill.featured ? `<span class="skill-featured-badge">${skill.featuredLabel || "Featured"}</span>` : ""}
          <div class="skill-header">
            <div class="skill-title-group">
              <div class="skill-icon-wrap" aria-hidden="true">${iconSvg}</div>
              <div>
                <h3 class="skill-name">${skill.name}</h3>
                <span class="skill-cat-label">${skill.category.toUpperCase()}</span>
              </div>
            </div>
            <span class="skill-status-tag">${skill.status}</span>
          </div>

          <div class="skill-dots-row">
            <div class="skill-indicator-dots" data-level="${skill.level}" aria-label="${skill.name} proficiency ${skill.level} out of ${skill.maxLevel}">
              ${dotsHtml}
            </div>
            <span class="skill-level-num">${skill.level}/${skill.maxLevel}</span>
          </div>

          <p class="skill-desc">${skill.description}</p>

          <div class="skill-tag-pills">
            ${tagsHtml}
          </div>
        </div>
      `;
      })
      .join("");

    animateSkillDots();
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    soundFx.playClick();
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    renderSkills(btn.getAttribute("data-category"));
  });

  function animateSkillDots() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerCardAnimation(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 50px 0px" }
    );

    function triggerCardAnimation(card) {
      card.classList.add("revealed");
      const dots = card.querySelectorAll(".dot-unit[data-fill='true']");
      dots.forEach((dot, idx) => {
        setTimeout(() => {
          dot.classList.add("filled");
        }, 60 + idx * 40);
      });
    }

    document.querySelectorAll(".skill-card").forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        triggerCardAnimation(card);
      } else {
        observer.observe(card);
      }
    });
  }

  renderSkills("all");
}
