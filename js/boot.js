/**
 * RAGHVENDRA.OS — Ember & Emerald Forge Loading Sequence
 * Inspired by ThreeUI's Ashen Ember preloader, upgraded with dual orbital rings,
 * rising ember sparks, smooth stage telemetry, and instant reduced-motion bypass.
 */

import { soundFx } from "./audio.js";

export function initBootSequence() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.dispatchEvent(new CustomEvent("portfolio:boot-complete"));
    return;
  }
  playBootLoader(false);
}

let activeBootRaf = null;
let activeFinishTimeout = null;
let activeHideTimeout = null;

export function playBootLoader(isManualReplay = true) {
  if (activeBootRaf) {
    cancelAnimationFrame(activeBootRaf);
    activeBootRaf = null;
  }
  if (activeFinishTimeout) {
    clearTimeout(activeFinishTimeout);
    activeFinishTimeout = null;
  }
  if (activeHideTimeout) {
    clearTimeout(activeHideTimeout);
    activeHideTimeout = null;
  }

  let bootScreen = document.getElementById("boot-screen");
  if (!bootScreen) {
    bootScreen = document.createElement("div");
    bootScreen.id = "boot-screen";
    bootScreen.setAttribute("role", "progressbar");
    bootScreen.setAttribute("aria-label", "Loading Portfolio");
    bootScreen.setAttribute("aria-valuemin", "0");
    bootScreen.setAttribute("aria-valuemax", "100");
    bootScreen.setAttribute("aria-valuenow", "0");
    document.body.appendChild(bootScreen);
  }

  // Generate 12 rising ember sparks with varied trajectories & timings
  const sparksHtml = Array.from({ length: 12 }, (_, i) => {
    const dx = ((i % 2 === 0 ? 1 : -1) * (6 + (i * 5) % 22)).toFixed(0);
    const delay = ((i * 0.21) % 2.4).toFixed(2);
    const dur = (1.9 + (i % 4) * 0.38).toFixed(2);
    const isEmerald = i % 3 === 0 ? "spark-emerald" : "";
    return `<i class="${isEmerald}" style="--dx:${dx}px; --delay:${delay}s; --dur:${dur}s;"></i>`;
  }).join("");

  bootScreen.innerHTML = `
    <div class="ember-loader-shell">
      <div class="ember-orbit-stage" aria-hidden="true">
        <span class="ember-ring ring-outer"></span>
        <span class="ember-ring ring-inner"></span>
        <div class="ember-core">
          <b></b>
          ${sparksHtml}
        </div>
      </div>

      <div class="ember-loader-eyebrow font-mono">RAGHVENDRA.OS // PORTFOLIO</div>
      <div class="ember-loader-title">Raghvendra Pratap Singh</div>
      <div class="ember-loader-subtitle font-mono">Student • Frontend Developer • Software Engineer</div>

      <div class="ember-bar-track" aria-hidden="true">
        <span class="ember-bar-fill" id="boot-progress-bar"></span>
      </div>

      <div class="ember-loader-meta font-mono">
        <span id="boot-stage-text">Gathering embers...</span>
        <span id="boot-progress-text" class="ember-pct">0%</span>
      </div>

      <button class="boot-skip-btn" id="boot-skip-btn" type="button">SKIP [ESC]</button>
    </div>
  `;

  bootScreen.classList.remove("boot-done");
  bootScreen.style.display = "flex";
  bootScreen.style.opacity = "";
  bootScreen.style.visibility = "";
  bootScreen.style.pointerEvents = "";

  const progressBar = document.getElementById("boot-progress-bar");
  const progressText = document.getElementById("boot-progress-text");
  const stageText = document.getElementById("boot-stage-text");
  const skipBtn = document.getElementById("boot-skip-btn");

  const stages = [
    { threshold: 0, text: "Gathering embers..." },
    { threshold: 28, text: "Igniting WebGL & 3D core..." },
    { threshold: 62, text: "Hydrating projects & skills..." },
    { threshold: 90, text: "Entering digital forge..." },
    { threshold: 100, text: "Ready." }
  ];

  let isFinished = false;
  const durationMs = isManualReplay ? 1500 : 1250;
  const startTime = performance.now();

  function handleKeydown(e) {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      finishBoot();
    }
  }

  function finishBoot() {
    if (isFinished) return;
    isFinished = true;

    window.removeEventListener("keydown", handleKeydown);
    if (activeBootRaf) {
      cancelAnimationFrame(activeBootRaf);
      activeBootRaf = null;
    }
    if (activeFinishTimeout) {
      clearTimeout(activeFinishTimeout);
      activeFinishTimeout = null;
    }

    if (progressBar) progressBar.style.transform = "scaleX(1)";
    if (progressText) progressText.textContent = "100%";
    if (stageText) stageText.textContent = "Ready.";
    bootScreen.setAttribute("aria-valuenow", "100");

    soundFx.playBoot();
    bootScreen.classList.add("boot-done");
    window.dispatchEvent(new CustomEvent("portfolio:boot-complete"));

    activeHideTimeout = setTimeout(() => {
      if (bootScreen && isFinished) {
        bootScreen.style.display = "none";
      }
      activeHideTimeout = null;
    }, 650);
  }

  if (skipBtn) {
    skipBtn.onclick = (e) => {
      e.stopPropagation();
      finishBoot();
    };
  }

  bootScreen.onclick = () => finishBoot();
  window.addEventListener("keydown", handleKeydown);

  function tick(now) {
    if (isFinished) return;
    const elapsed = now - startTime;
    const rawT = Math.min(1, elapsed / durationMs);
    // Smooth ease-out curve for organic loading progression
    const eased = 1 - Math.pow(1 - rawT, 2.3);
    const pct = Math.min(100, Math.round(eased * 100));

    if (progressBar) progressBar.style.transform = `scaleX(${(pct / 100).toFixed(4)})`;
    if (progressText) progressText.textContent = `${pct}%`;
    bootScreen.setAttribute("aria-valuenow", String(pct));

    if (stageText) {
      let currentLabel = stages[0].text;
      for (const s of stages) {
        if (pct >= s.threshold) currentLabel = s.text;
      }
      if (stageText.textContent !== currentLabel) {
        stageText.textContent = currentLabel;
      }
    }

    if (rawT < 1) {
      activeBootRaf = requestAnimationFrame(tick);
    } else {
      activeFinishTimeout = setTimeout(finishBoot, 180);
    }
  }

  activeBootRaf = requestAnimationFrame(tick);
}

window.replayBootAnimation = () => playBootLoader(true);
