/**
 * RAGHVENDRA.OS Boot Sequence Controller
 * Guaranteed Opening Loading Animation
 */

import { soundFx } from "./audio.js";

export function initBootSequence() {
  playBootLoader();
}

let activeBootInterval = null;
let activeFinishTimeout = null;

export function playBootLoader() {
  // Clear any existing running boot timers
  if (activeBootInterval) {
    clearInterval(activeBootInterval);
    activeBootInterval = null;
  }
  if (activeFinishTimeout) {
    clearTimeout(activeFinishTimeout);
    activeFinishTimeout = null;
  }

  let bootScreen = document.getElementById("boot-screen");

  // Re-create boot screen if previously removed and user wants to replay
  if (!bootScreen) {
    bootScreen = document.createElement("div");
    bootScreen.id = "boot-screen";
    bootScreen.setAttribute("role", "dialog");
    bootScreen.setAttribute("aria-label", "System Initializing");
    bootScreen.innerHTML = `
      <div class="boot-terminal-box">
        <div class="boot-header-title">&gt; RAGHVENDRA.OS // BOOT LOADER v2.6.4</div>
        <div class="boot-logs-container" id="boot-logs"></div>
        <div class="boot-progress-bar-container">
          <div class="boot-progress-bar-fill" id="boot-progress-bar"></div>
        </div>
        <div class="boot-footer-bar">
          <span>PROGRESS: <span id="boot-progress-text" class="text-cyan">0%</span></span>
          <button class="boot-skip-btn" id="boot-skip-btn">SKIP [ESC]</button>
        </div>
      </div>
    `;
    document.body.appendChild(bootScreen);
  }

  bootScreen.classList.remove("boot-done");
  bootScreen.style.display = "flex";
  bootScreen.style.opacity = "1";
  bootScreen.style.visibility = "visible";
  bootScreen.style.pointerEvents = "auto";

  const logsContainer = document.getElementById("boot-logs");
  const progressBar = document.getElementById("boot-progress-bar");
  const progressText = document.getElementById("boot-progress-text");
  const skipBtn = document.getElementById("boot-skip-btn");

  if (!logsContainer) return;
  logsContainer.innerHTML = "";
  if (progressBar) progressBar.style.width = "0%";
  if (progressText) progressText.textContent = "0%";

  const logs = [
    { text: "INITIALIZING RAGHVENDRA.OS Kernel...", tag: "cyan" },
    { text: "Loading developer modules... [OK]", tag: "dim" },
    { text: "Loading projects database... [OK]", tag: "dim" },
    { text: "Loading skills & technical competencies... [OK]", tag: "dim" },
    { text: "Loading creativity & problem solving engine... [OK]", tag: "dim" },
    { text: "[████████████████████] 100%", tag: "cyan" },
    { text: "SYSTEM ONLINE. Welcome, Raghvendra.", tag: "green" }
  ];

  let currentStep = 0;
  let isFinished = false;

  function addLog(item) {
    const p = document.createElement("div");
    p.className = "boot-log-line";
    if (item.tag === "green") {
      p.innerHTML = `<span class="cmd-green" style="font-weight: 700;">${item.text}</span>`;
    } else if (item.tag === "cyan") {
      p.innerHTML = `<span class="cmd-cyan" style="font-weight: 600;">${item.text}</span>`;
    } else {
      p.innerHTML = `<span class="cmd-dim">${item.text}</span>`;
    }
    logsContainer.appendChild(p);
    soundFx.playKey();
  }

  function handleKeydown(e) {
    if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      finishBoot();
    }
  }

  function finishBoot() {
    if (isFinished) return;
    isFinished = true;

    // Clean up event listeners and intervals immediately
    window.removeEventListener("keydown", handleKeydown);
    if (activeBootInterval) {
      clearInterval(activeBootInterval);
      activeBootInterval = null;
    }
    if (activeFinishTimeout) {
      clearTimeout(activeFinishTimeout);
      activeFinishTimeout = null;
    }

    soundFx.playBoot();
    bootScreen.classList.add("boot-done");

    setTimeout(() => {
      if (bootScreen && isFinished) {
        bootScreen.style.display = "none";
      }
    }, 600);
  }

  if (skipBtn) {
    skipBtn.onclick = (e) => {
      e.stopPropagation();
      finishBoot();
    };
  }

  bootScreen.onclick = (e) => {
    // Only finish if clicking directly on overlay or terminal box
    finishBoot();
  };

  // Register clean keyboard listener
  window.addEventListener("keydown", handleKeydown);

  activeBootInterval = setInterval(() => {
    if (currentStep < logs.length) {
      addLog(logs[currentStep]);
      currentStep++;
      const progress = Math.min(100, Math.round((currentStep / logs.length) * 100));
      if (progressBar) progressBar.style.width = `${progress}%`;
      if (progressText) progressText.textContent = `${progress}%`;
    } else {
      clearInterval(activeBootInterval);
      activeBootInterval = null;
      activeFinishTimeout = setTimeout(finishBoot, 400);
    }
  }, 190);
}

// Global hook to allow replaying from terminal or button
window.replayBootAnimation = playBootLoader;
