/**
 * Skills Visualizer & Category Filter Subsystem
 * RAGHVENDRA.OS Skills Engine
 */

import { skillsData, skillCategories, getSkillDots } from "../data/skills.js";
import { soundFx } from "./audio.js";

export function initSkills() {
  const container = document.getElementById("skills-container");
  const filterBar = document.getElementById("skills-filter-bar");
  if (!container || !filterBar) return;

  // Render Filter Buttons
  filterBar.innerHTML = skillCategories
    .map(
      (cat, i) => `
      <button class="filter-btn ${i === 0 ? "active" : ""}" data-category="${cat.id}">
        ${cat.label}
      </button>
    `
    )
    .join("");

  // Render Skills Cards
  function renderSkills(category = "all") {
    const filtered = category === "all" 
      ? skillsData 
      : skillsData.filter((s) => s.category === category);

    container.innerHTML = filtered
      .map((skill, index) => {
        // Generate dot units
        let dotsHtml = "";
        for (let i = 1; i <= skill.maxLevel; i++) {
          dotsHtml += `<div class="dot-unit" data-fill="${i <= skill.level ? "true" : "false"}"></div>`;
        }

        const tagsHtml = skill.tags
          .map((t) => `<span class="skill-pill">${t}</span>`)
          .join("");

        return `
        <div class="skill-card reveal" style="transition-delay: ${index * 0.05}s">
          <div class="skill-header">
            <div class="skill-title-group">
              <div class="skill-icon-wrap">
                <span class="font-mono text-cyan" style="font-size: 0.95rem; font-weight: 700;">&lt;/&gt;</span>
              </div>
              <div>
                <h3 class="skill-name">${skill.name}</h3>
                <span class="text-muted font-mono" style="font-size: 0.72rem;">Category: ${skill.category.toUpperCase()}</span>
              </div>
            </div>
            <span class="skill-status-tag">${skill.status}</span>
          </div>

          <div class="skill-dots-row">
            <div class="skill-indicator-dots" data-level="${skill.level}">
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

    // Trigger dot animation observer
    animateSkillDots();
  }

  // Filter Click Handler
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    soundFx.playClick();
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const cat = btn.getAttribute("data-category");
    renderSkills(cat);
  });

  // Staggered Dot Fill Animation on Viewport Entry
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
        }, 80 + idx * 45);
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
