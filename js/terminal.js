/**
 * Interactive Terminal & Code Inspector Subsystem
 * RAGHVENDRA.OS Terminal Engine
 */

import { terminalCommands } from "../data/terminalCommands.js";
import { profileData } from "../data/profile.js";
import { soundFx } from "./audio.js";

export function initTerminal() {
  const terminalHistory = document.getElementById("terminal-history");
  const terminalInput = document.getElementById("terminal-input");
  const quickChips = document.querySelectorAll(".cmd-chip");
  const tabBtns = document.querySelectorAll(".terminal-tab-btn");
  const tabContents = document.querySelectorAll(".terminal-tab-content");

  if (!terminalHistory || !terminalInput) return;

  const history = [];
  let historyIndex = -1;
  let draftInput = "";

  // Initial greeting message in terminal
  appendOutput(`
<span class="cmd-cyan">RAGHVENDRA.OS Shell [v2.6.4-prod]</span>
(c) 2026 Raghvendra. All systems operational.

Type <span class="cmd-cyan">'help'</span> to see available commands or click quick chips below.
`, false);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      terminalHistory.scrollTop = terminalHistory.scrollHeight;
    });
  }

  // Command executor
  function executeCommand(rawCmd) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    soundFx.playKey();

    // Add to history
    history.push(trimmed);
    historyIndex = history.length;
    draftInput = "";

    // Print command line
    const promptDisplay = window.innerWidth <= 480 ? "r@dev:~$" : `${profileData.handle}:~$`;
    const cmdLine = document.createElement("div");
    cmdLine.className = "terminal-line";
    cmdLine.innerHTML = `<span class="terminal-prompt">${promptDisplay}</span> <span class="cmd-highlight">${escapeHtml(trimmed)}</span>`;
    terminalHistory.appendChild(cmdLine);

    const lower = trimmed.toLowerCase();

    // Check clear
    if (lower === "clear" || lower === "cls") {
      terminalHistory.innerHTML = "";
      terminalInput.value = "";
      return;
    }

    let response = "";

    // Check exact command matches first (e.g. "sudo hire raghvendra", "cat resume")
    if (terminalCommands[lower]) {
      response = terminalCommands[lower].execute();
    } else {
      // Split command and arguments
      const parts = trimmed.split(" ");
      const mainCmd = parts[0].toLowerCase();
      const args = parts.slice(1).join(" ");

      if (terminalCommands[mainCmd]) {
        response = terminalCommands[mainCmd].execute(args);
      } else {
        response = `<span class="cmd-red">Command not recognized: '${escapeHtml(trimmed)}'. Type 'help' for available commands.</span>`;
      }
    }

    appendOutput(response, true);
    terminalInput.value = "";
    scrollToBottom();
  }

  function appendOutput(content, isCommand = true) {
    const outDiv = document.createElement("div");
    outDiv.className = "terminal-line";
    outDiv.innerHTML = content;
    terminalHistory.appendChild(outDiv);
    scrollToBottom();
  }

  function escapeHtml(text) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }

  // Keyboard navigation (Enter, Up, Down, Tab)
  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      executeCommand(terminalInput.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        if (historyIndex === history.length) {
          draftInput = terminalInput.value;
        }
        if (historyIndex > 0) {
          historyIndex--;
          terminalInput.value = history[historyIndex];
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex++;
        terminalInput.value = history[historyIndex];
      } else if (historyIndex === history.length - 1) {
        historyIndex = history.length;
        terminalInput.value = draftInput;
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const current = terminalInput.value.trim().toLowerCase();
      if (current) {
        const matches = Object.keys(terminalCommands).filter((cmd) =>
          cmd.startsWith(current)
        );
        if (matches.length === 1) {
          terminalInput.value = matches[0];
        } else if (matches.length > 1) {
          appendOutput(`<span class="cmd-dim">${matches.join("   ")}</span>`, false);
        }
      }
    } else {
      soundFx.playKey();
    }
  });

  // Quick Chips Click
  quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd");
      if (cmd) {
        terminalInput.value = cmd;
        executeCommand(cmd);
        // Switch to terminal tab if not active
        const termTabBtn = document.querySelector('[data-tab="terminal"]');
        if (termTabBtn) termTabBtn.click();
      }
    });
  });

  // Tab Header Switching (3D Core vs engineer.py vs Terminal vs System)
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabContents.forEach((c) => c.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const targetContent = document.getElementById(`tab-content-${targetTab}`);
      if (targetContent) targetContent.classList.add("active");

      soundFx.playClick();
      if (targetTab === "terminal") {
        setTimeout(() => terminalInput.focus(), 50);
      }
    });
  });

  // Auto-focus terminal when clicking anywhere in terminal body
  const terminalCard = document.querySelector(".terminal-card");
  if (terminalCard) {
    terminalCard.addEventListener("click", (e) => {
      if (!e.target.closest("button") && !e.target.closest("a")) {
        const activeTab = document.querySelector(".terminal-tab-btn.active");
        if (activeTab && activeTab.getAttribute("data-tab") === "terminal") {
          terminalInput.focus();
        }
      }
    });
  }
}
