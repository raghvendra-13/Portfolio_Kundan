/**
 * Futuristic Custom Dual-Layer Cursor
 * RAGHVENDRA.OS Cursor Subsystem
 */

export function initCustomCursor() {
  // Check if device is touch-based or reduced-motion is requested
  if (
    window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const dot = document.createElement("div");
  dot.className = "custom-cursor-dot";
  document.body.appendChild(dot);

  const ring = document.createElement("div");
  ring.className = "custom-cursor-ring";
  document.body.appendChild(ring);

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  window.addEventListener("mousedown", () => {
    ring.classList.add("cursor-click");
  });

  window.addEventListener("mouseup", () => {
    ring.classList.remove("cursor-click");
  });

  // Smooth trailing ring loop
  function render() {
    ringX += (mouseX - ringX) * 0.22;
    ringY += (mouseY - ringY) * 0.22;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(render);
  }
  render();

  // Clean event delegation for all interactive elements (zero listener leaks)
  const interactiveSelector = 'a, button, input, textarea, .project-card, .skill-card, .glass-card, .cmd-chip, .terminal-tab-btn, .filter-btn, .btn, [role="button"]';

  document.addEventListener("mouseover", (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelector)) {
      ring.classList.add("cursor-hover");
    }
  }, { passive: true });

  document.addEventListener("mouseout", (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelector)) {
      // Only remove if not moving into another child of the interactive element
      if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest(interactiveSelector)) {
        ring.classList.remove("cursor-hover");
      }
    }
  }, { passive: true });

  // Hide cursor cleanly when pointer leaves the window
  document.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    dot.style.opacity = "1";
    ring.style.opacity = "1";
  });

  // Hide immediately if touch event detected
  window.addEventListener("touchstart", () => {
    dot.style.display = "none";
    ring.style.display = "none";
  }, { once: true, passive: true });
}
