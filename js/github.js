/**
 * GitHub Showcase & Activity Feed Subsystem
 * RAGHVENDRA.OS GitHub Client
 */

import { profileData } from "../data/profile.js";

export function initGithub() {
  const container = document.getElementById("github-container");
  if (!container) return;

  const username = "raghvendra-13";
  const profileUrl = profileData.links.github;

  // Render initial card skeleton & UI structure
  container.innerHTML = `
    <div class="github-card reveal">
      <div class="github-profile-header">
        <div class="gh-user-info">
          <div class="gh-avatar-placeholder" id="gh-avatar">
            <span class="font-mono">R/</span>
          </div>
          <div>
            <div class="gh-name" id="gh-name">${profileData.name}</div>
            <div class="gh-handle" id="gh-handle">@${username}</div>
            <p class="text-muted" style="font-size: 0.85rem; margin-top: 0.25rem;" id="gh-bio">
              ${profileData.bio}
            </p>
          </div>
        </div>

        <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-cyber">
          <span>Explore GitHub Profile</span>
          <span class="font-mono">↗</span>
        </a>
      </div>

      <div class="gh-activity-container">
        <div class="gh-matrix-title">
          <span>DEVELOPER ACTIVITY & REPOSITORIES</span>
          <span class="text-cyan font-mono" style="font-size: 0.72rem;">● SYNCED DEV MATRIX</span>
        </div>

        <!-- Simulated Authentic GitHub Activity Matrix -->
        <div class="gh-activity-grid" id="gh-activity-grid"></div>
      </div>
    </div>
  `;

  // Populate Activity Matrix with randomized consistent levels
  const matrixGrid = document.getElementById("gh-activity-grid");
  if (matrixGrid) {
    let cellsHtml = "";
    // 28 cols * 7 rows = 196 cells
    const totalCells = 28 * 7;
    for (let i = 0; i < totalCells; i++) {
      // Deterministic pseudo-random pattern for realistic look
      const rand = (Math.sin(i * 999 + 42) + 1) / 2;
      let level = "";
      if (rand > 0.85) level = "lvl-3";
      else if (rand > 0.65) level = "lvl-2";
      else if (rand > 0.4) level = "lvl-1";

      cellsHtml += `<div class="gh-cell ${level}" title="Contribution Node ${i + 1}"></div>`;
    }
    matrixGrid.innerHTML = cellsHtml;
  }

  // Safe live API fetch with silent graceful fallback
  fetch(`https://api.github.com/users/${username}`)
    .then((res) => {
      if (!res.ok) throw new Error("GitHub API response not OK");
      return res.json();
    })
    .then((data) => {
      if (data && data.avatar_url) {
        const avatarEl = document.getElementById("gh-avatar");
        if (avatarEl) {
          avatarEl.innerHTML = `<img src="${data.avatar_url}" alt="${username}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;" />`;
        }
      }
      if (data && data.bio) {
        const bioEl = document.getElementById("gh-bio");
        if (bioEl) bioEl.textContent = data.bio;
      }
    })
    .catch((err) => {
      // Graceful fallback to static data
      console.log("GitHub live data fallback active");
    });
}
