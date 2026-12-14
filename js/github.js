/**
 * GitHub Showcase & Live Telemetry Subsystem
 * RAGHVENDRA.OS GitHub Client
 */

import { profileData } from "../data/profile.js";

export function initGithub() {
  const container = document.getElementById("github-container");
  if (!container) return;

  const username = "raghvendra-13";
  const profileUrl = profileData.links.github;

  container.innerHTML = `
    <div class="github-card reveal">
      <div class="github-profile-header">
        <div class="gh-user-info">
          <div class="gh-avatar-placeholder" id="gh-avatar">
            <span class="font-mono">RP</span>
          </div>
          <div>
            <div class="gh-name" id="gh-name">${profileData.name}</div>
            <div class="gh-handle" id="gh-handle">@${username}</div>
            <p class="text-muted" style="font-size: 0.88rem; margin-top: 0.25rem;" id="gh-bio">
              ${profileData.bio}
            </p>
          </div>
        </div>

        <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-cyber btn-sm">
          <span>View GitHub Profile</span>
          <span class="font-mono">↗</span>
        </a>
      </div>

      <div class="gh-stats-row" id="gh-stats-row"></div>

      <div class="gh-activity-container">
        <div class="gh-matrix-title">
          <span>OPEN-SOURCE &amp; VERSION CONTROL MATRIX</span>
          <span class="text-cyan font-mono" style="font-size: 0.7rem;">● @${username}</span>
        </div>

        <div class="gh-activity-grid" id="gh-activity-grid"></div>
      </div>
    </div>
  `;

  const matrixGrid = document.getElementById("gh-activity-grid");
  if (matrixGrid) {
    let cellsHtml = "";
    const totalCells = 28 * 7;
    for (let i = 0; i < totalCells; i++) {
      const rand = (Math.sin(i * 999 + 42) + 1) / 2;
      let level = "";
      if (rand > 0.85) level = "lvl-3";
      else if (rand > 0.65) level = "lvl-2";
      else if (rand > 0.4) level = "lvl-1";

      cellsHtml += `<div class="gh-cell ${level}"></div>`;
    }
    matrixGrid.innerHTML = cellsHtml;
  }

  // Live GitHub API hydration with silent graceful fallback
  fetch(`https://api.github.com/users/${username}`)
    .then((res) => {
      if (!res.ok) throw new Error("GitHub API unavailable");
      return res.json();
    })
    .then((data) => {
      if (data && data.avatar_url) {
        const avatarEl = document.getElementById("gh-avatar");
        if (avatarEl) {
          avatarEl.innerHTML = `<img src="${data.avatar_url}" alt="${username}" style="width: 100%; height: 100%; object-fit: cover;" />`;
        }
      }
      if (data && data.bio) {
        const bioEl = document.getElementById("gh-bio");
        if (bioEl) bioEl.textContent = data.bio;
      }
      const statsEl = document.getElementById("gh-stats-row");
      if (statsEl && typeof data.public_repos === "number") {
        statsEl.innerHTML = `
          <span class="gh-stat-pill">Public Repos: <strong class="text-primary">${data.public_repos}</strong></span>
          <span class="gh-stat-pill">Followers: <strong class="text-primary">${data.followers ?? 0}</strong></span>
          <span class="gh-stat-pill">Following: <strong class="text-primary">${data.following ?? 0}</strong></span>
        `;
      }
    })
    .catch(() => {
      // Silent fallback when offline or rate-limited
    });
}
