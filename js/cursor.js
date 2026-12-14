/**
 * Global Cyberpunk Interactive Cursor Component
 * Reusable, zero-leak, 60fps requestAnimationFrame cursor system featuring:
 * - Glowing white core dot with cyan neon bloom (#00E5FF)
 * - Spring-lagged holographic ring with cyan -> electric purple (#A855F7) gradient border
 * - Pooled Canvas 2D glowing particle trail + expanding click ripples + burst particles
 * - Delegated magnetic attraction (supports dynamically rendered buttons & nav links)
 * - "VIEW PROJECT" circular orb + soft neon glow on hovered .project-card
 * - Auto-disabled on touch devices & prefers-reduced-motion
 */

const MAG_BTN_SELECTOR =
  ".btn, .magnetic-btn, .cmd-chip, .terminal-tab-btn, .filter-btn, .social-icon-btn, .btn-icon-hud, .code-copy-btn, .modal-close-btn";
const NAV_SELECTOR = ".nav-link, .nav-brand, .footer-nav a, .footer-socials a";
const PROJECT_CARD_SELECTOR = ".project-card";
const INTERACTIVE_SELECTOR = 'a, button, input, textarea, select, [role="button"]';

export function initCustomCursor() {
  const coarseQuery = window.matchMedia("(hover: none) and (pointer: coarse)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (coarseQuery.matches || motionQuery.matches) {
    return null;
  }

  // Prevent duplicate mounts if called more than once
  if (window.__cyberCursorInstance) {
    return window.__cyberCursorInstance;
  }

  const ac = new AbortController();
  const { signal } = ac;

  // 1. Canvas layer for particle trail, click ripples, and click bursts
  const canvas = document.createElement("canvas");
  canvas.className = "cyber-cursor-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  // 2. Main glowing white dot with cyan neon lighting
  const dot = document.createElement("div");
  dot.className = "modern-cursor-dot cyber-cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  document.body.appendChild(dot);

  // 3. Outer holographic cyan/purple gradient ring
  const ring = document.createElement("div");
  ring.className = "modern-cursor-ring cyber-cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.innerHTML = `<span class="cyber-cursor-label font-mono">VIEW PROJECT</span>`;
  document.body.appendChild(ring);

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = window.innerWidth;
  let height = window.innerHeight;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();

  // Cursor & Physics State
  let mouseX = -120;
  let mouseY = -120;
  let prevX = -120;
  let prevY = -120;
  let ringX = -120;
  let ringY = -120;
  let visible = false;
  let insideIframe = false;
  let rafId = 0;

  // Contextual Targets
  let activeMagnetEl = null;
  let activeProjectEl = null;
  let hoverMode = "default"; // default | nav | button | project | generic

  // Object-pooled particles & ripples (avoids GC churn & memory leaks)
  const MAX_PARTICLES = 110;
  const particles = [];
  const ripples = [];
  const COLORS = ["0, 229, 255", "168, 85, 247", "255, 255, 255"];

  function spawnParticle(x, y, vx, vy, radius, decay, colorIdx) {
    if (particles.length >= MAX_PARTICLES) {
      particles.shift();
    }
    particles.push({
      x,
      y,
      vx,
      vy,
      radius,
      alpha: 0.9,
      decay,
      rgb: COLORS[colorIdx % COLORS.length]
    });
  }

  function spawnRipple(x, y) {
    if (ripples.length > 10) ripples.shift();
    ripples.push({
      x,
      y,
      radius: 8,
      maxRadius: 68,
      alpha: 0.95
    });
  }

  function setVisibility(show) {
    const next = show && !insideIframe;
    dot.style.opacity = next ? "1" : "0";
    ring.style.opacity = next ? "1" : "0";
    canvas.style.opacity = next ? "1" : "0";
  }

  function clearMagnet() {
    if (activeMagnetEl) {
      activeMagnetEl.style.transform = "";
      activeMagnetEl = null;
    }
  }

  function clearProjectGlow() {
    if (activeProjectEl) {
      activeProjectEl.classList.remove("cyber-card-neon");
      activeProjectEl = null;
    }
  }

  function updateModeClass(mode) {
    hoverMode = mode;
    ring.classList.toggle("cursor-hover", mode === "generic");
    ring.classList.toggle("cursor-nav-hover", mode === "nav");
    ring.classList.toggle("cursor-magnetic", mode === "button");
    ring.classList.toggle("cursor-card-hover", mode === "project");
    dot.classList.toggle("cursor-dot-hidden", mode === "button" || mode === "project");
  }

  // Pointer Move
  window.addEventListener(
    "mousemove",
    (e) => {
      insideIframe = false;
      if (!visible) {
        visible = true;
        ringX = e.clientX;
        ringY = e.clientY;
        prevX = e.clientX;
        prevY = e.clientY;
      }
      setVisibility(true);

      prevX = mouseX;
      prevY = mouseY;
      mouseX = e.clientX;
      mouseY = e.clientY;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      // Apply subtle magnetic pull to current hovered button or nav link
      if (activeMagnetEl) {
        const rect = activeMagnetEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const maxPullX = hoverMode === "nav" ? 5 : 8;
        const maxPullY = hoverMode === "nav" ? 3.5 : 6;
        const pullX = Math.max(-maxPullX, Math.min(maxPullX, (mouseX - cx) * 0.2));
        const pullY = Math.max(-maxPullY, Math.min(maxPullY, (mouseY - cy) * 0.22));
        activeMagnetEl.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 0)`;
      }

      // Spawn glowing trail particles based on pointer travel distance
      const dx = mouseX - prevX;
      const dy = mouseY - prevY;
      const dist = Math.hypot(dx, dy);
      if (dist > 2.5) {
        const count = dist > 18 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          const jitterX = (Math.random() - 0.5) * 0.7;
          const jitterY = (Math.random() - 0.5) * 0.7;
          const colorIdx = Math.random() > 0.45 ? 0 : Math.random() > 0.35 ? 1 : 2;
          spawnParticle(
            mouseX + (Math.random() - 0.5) * 4,
            mouseY + (Math.random() - 0.5) * 4,
            dx * 0.06 + jitterX,
            dy * 0.06 + jitterY,
            Math.random() * 2 + 1.2,
            0.032 + Math.random() * 0.02,
            colorIdx
          );
        }
      }
    },
    { passive: true, signal }
  );

  // Click Ripple + Particle Burst
  window.addEventListener(
    "mousedown",
    (e) => {
      if (insideIframe) return;
      ring.classList.add("cursor-clicking");
      spawnRipple(e.clientX, e.clientY);

      const burstCount = 16;
      for (let i = 0; i < burstCount; i++) {
        const angle = (i / burstCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const speed = 1.6 + Math.random() * 2.8;
        spawnParticle(
          e.clientX,
          e.clientY,
          Math.cos(angle) * speed,
          Math.sin(angle) * speed,
          Math.random() * 2.2 + 1.4,
          0.03 + Math.random() * 0.02,
          i
        );
      }
    },
    { passive: true, signal }
  );

  window.addEventListener(
    "mouseup",
    () => {
      ring.classList.remove("cursor-clicking");
    },
    { passive: true, signal }
  );

  // Delegated Hover State Machine (works for dynamic skills, modals, nav, project cards)
  document.addEventListener(
    "mouseover",
    (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      if (target.tagName === "IFRAME") {
        insideIframe = true;
        setVisibility(false);
        return;
      }

      const btnEl = target.closest(MAG_BTN_SELECTOR);
      if (btnEl) {
        if (activeMagnetEl && activeMagnetEl !== btnEl) clearMagnet();
        activeMagnetEl = btnEl;
        clearProjectGlow();
        updateModeClass("button");
        return;
      }

      const navEl = target.closest(NAV_SELECTOR);
      if (navEl) {
        if (activeMagnetEl && activeMagnetEl !== navEl) clearMagnet();
        activeMagnetEl = navEl;
        clearProjectGlow();
        updateModeClass("nav");
        return;
      }

      const projEl = target.closest(PROJECT_CARD_SELECTOR);
      if (projEl) {
        clearMagnet();
        if (activeProjectEl && activeProjectEl !== projEl) clearProjectGlow();
        activeProjectEl = projEl;
        activeProjectEl.classList.add("cyber-card-neon");
        updateModeClass("project");
        return;
      }

      if (target.closest(INTERACTIVE_SELECTOR)) {
        clearMagnet();
        clearProjectGlow();
        updateModeClass("generic");
      }
    },
    { passive: true, signal }
  );

  document.addEventListener(
    "mouseout",
    (e) => {
      const rel = e.relatedTarget;

      if (e.target && e.target.tagName === "IFRAME") {
        insideIframe = false;
        if (visible) setVisibility(true);
      }

      if (activeMagnetEl && (!rel || !rel.closest || !rel.closest(MAG_BTN_SELECTOR + ", " + NAV_SELECTOR))) {
        clearMagnet();
      }

      if (activeProjectEl && (!rel || !rel.closest || !rel.closest(PROJECT_CARD_SELECTOR))) {
        clearProjectGlow();
      }

      if (!rel || !rel.closest) {
        updateModeClass("default");
        return;
      }

      if (rel.closest(MAG_BTN_SELECTOR)) {
        updateModeClass("button");
      } else if (rel.closest(NAV_SELECTOR)) {
        updateModeClass("nav");
      } else if (rel.closest(PROJECT_CARD_SELECTOR)) {
        activeProjectEl = rel.closest(PROJECT_CARD_SELECTOR);
        activeProjectEl.classList.add("cyber-card-neon");
        updateModeClass("project");
      } else if (rel.closest(INTERACTIVE_SELECTOR)) {
        updateModeClass("generic");
      } else {
        updateModeClass("default");
      }
    },
    { passive: true, signal }
  );

  document.addEventListener(
    "mouseleave",
    () => {
      visible = false;
      clearMagnet();
      clearProjectGlow();
      setVisibility(false);
    },
    { passive: true, signal }
  );

  document.addEventListener(
    "mouseenter",
    () => {
      visible = true;
      setVisibility(true);
    },
    { passive: true, signal }
  );

  window.addEventListener("resize", resizeCanvas, { passive: true, signal });

  // Animation Loop (Spring Ring + Canvas Trail & Ripples)
  function render() {
    // Target point for outer ring (soft magnetic lock on buttons/nav)
    let targetX = mouseX;
    let targetY = mouseY;

    if (activeMagnetEl && (hoverMode === "button" || hoverMode === "nav")) {
      const rect = activeMagnetEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const attract = hoverMode === "button" ? 0.35 : 0.25;
      targetX = mouseX + (cx - mouseX) * attract;
      targetY = mouseY + (cy - mouseY) * attract;
    }

    const vx = (targetX - ringX) * 0.2;
    const vy = (targetY - ringY) * 0.2;
    ringX += vx;
    ringY += vy;

    // Subtle velocity stretch only in normal movement
    if (hoverMode === "default") {
      const speed = Math.min(Math.hypot(vx, vy), 20);
      if (speed > 1.2) {
        const angle = Math.atan2(vy, vx);
        const stretch = Math.min(speed * 0.015, 0.24);
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) rotate(${angle.toFixed(3)}rad) scale(${(1 + stretch).toFixed(3)}, ${(1 - stretch * 0.55).toFixed(3)})`;
      } else {
        ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      }
    } else {
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
    }

    // Draw Canvas Particles & Ripples
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.alpha -= p.decay;
      p.radius *= 0.975;

      if (p.alpha <= 0.02 || p.radius <= 0.25) {
        particles.splice(i, 1);
        continue;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.rgb}, ${p.alpha.toFixed(3)})`;
      ctx.shadowColor = `rgba(${p.rgb}, 0.85)`;
      ctx.shadowBlur = 8;
      ctx.fill();
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += (r.maxRadius - r.radius) * 0.16;
      r.alpha -= 0.045;

      if (r.alpha <= 0.02) {
        ripples.splice(i, 1);
        continue;
      }

      const grad = ctx.createLinearGradient(r.x - r.radius, r.y - r.radius, r.x + r.radius, r.y + r.radius);
      grad.addColorStop(0, `rgba(0, 229, 255, ${r.alpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(168, 85, 247, ${r.alpha.toFixed(3)})`);

      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.shadowColor = "rgba(0, 229, 255, 0.7)";
      ctx.shadowBlur = 10;
      ctx.stroke();
    }

    ctx.shadowBlur = 0;
    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);

  function destroy() {
    cancelAnimationFrame(rafId);
    ac.abort();
    clearMagnet();
    clearProjectGlow();
    canvas.remove();
    dot.remove();
    ring.remove();
    delete window.__cyberCursorInstance;
  }

  // Disable immediately on first touch or if reduced-motion becomes active
  window.addEventListener("touchstart", destroy, { once: true, passive: true, signal });
  motionQuery.addEventListener(
    "change",
    (e) => {
      if (e.matches) destroy();
    },
    { signal }
  );

  const instance = { destroy };
  window.__cyberCursorInstance = instance;
  return instance;
}
