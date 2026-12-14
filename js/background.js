/**
 * Subtle Particle Constellation & Optional Matrix Mode Background
 * RAGHVENDRA.OS Background Subsystem
 */

export function initBackground({ matrixOnly = false } = {}) {
  const container = document.getElementById("bg-canvas-container");
  if (!container) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const matrixCanvas = document.getElementById("matrix-canvas");
  const matrixCtx = matrixCanvas ? matrixCanvas.getContext("2d") : null;

  let width = window.innerWidth;
  let height = window.innerHeight;
  if (matrixCanvas) {
    matrixCanvas.width = width;
    matrixCanvas.height = height;
  }

  // Matrix Rain Mode (Optional Easter Egg via terminal `matrix` command)
  let updateMatrixDimensions = () => {};
  if (matrixCanvas && matrixCtx) {
    const chars = "01010101ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[];:=+*~#";
    const fontSize = 14;
    let columns = Math.floor(width / fontSize);
    let drops = Array(columns).fill(1);
    let matrixActive = false;

    updateMatrixDimensions = () => {
      columns = Math.floor(width / fontSize);
      drops = Array(columns).fill(1);
    };

    window.addEventListener("toggle-matrix-mode", () => {
      matrixActive = !matrixActive;
      matrixCanvas.classList.toggle("active", matrixActive);
      if (!matrixActive && matrixCtx) {
        matrixCtx.clearRect(0, 0, width, height);
      }
    });

    function drawMatrix() {
      if (matrixActive && !prefersReducedMotion) {
        matrixCtx.fillStyle = "rgba(7, 7, 9, 0.12)";
        matrixCtx.fillRect(0, 0, width, height);

        matrixCtx.fillStyle = "#34D399";
        matrixCtx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
          const text = chars.charAt(Math.floor(Math.random() * chars.length));
          matrixCtx.fillText(text, i * fontSize, drops[i] * fontSize);

          if (drops[i] * fontSize > height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }
      if (!prefersReducedMotion) {
        requestAnimationFrame(drawMatrix);
      }
    }

    if (!prefersReducedMotion) {
      drawMatrix();
    }
  }

  if (matrixOnly) {
    window.addEventListener("resize", () => {
      width = window.innerWidth;
      height = window.innerHeight;
      if (matrixCanvas) {
        matrixCanvas.width = width;
        matrixCanvas.height = height;
        updateMatrixDimensions();
      }
    });
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.id = "particle-canvas";
  container.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  canvas.width = width;
  canvas.height = height;

  const particles = [];
  const particleCount = Math.min(Math.floor((width * height) / 20000), 60);
  const maxDistance = 140;
  const mouse = { x: null, y: null, radius: width < 768 ? 90 : 150 };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.42;
      this.vy = (Math.random() - 0.5) * 0.42;
      this.radius = Math.random() * 1.4 + 0.8;
      this.baseAlpha = Math.random() * 0.35 + 0.15;
      // Mix luminous emerald (#34D399) & warm amber (#F59E0B)
      this.rgb = Math.random() > 0.3 ? "52, 211, 153" : "245, 158, 11";
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;

      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 0.9;
          this.y -= (dy / dist) * force * 0.9;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.rgb}, ${this.baseAlpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function handlePointerMove(clientX, clientY) {
    mouse.x = clientX;
    mouse.y = clientY;
  }

  function handlePointerLeave() {
    mouse.x = null;
    mouse.y = null;
  }

  window.addEventListener("mousemove", (e) => handlePointerMove(e.clientX, e.clientY), { passive: true });
  window.addEventListener("mouseout", handlePointerLeave, { passive: true });

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    mouse.radius = width < 768 ? 90 : 150;

    if (matrixCanvas) {
      matrixCanvas.width = width;
      matrixCanvas.height = height;
      updateMatrixDimensions();
    }

    for (let i = 0; i < particles.length; i++) {
      if (particles[i].x > width) particles[i].x = Math.random() * width;
      if (particles[i].y > height) particles[i].y = Math.random() * height;
    }

    if (prefersReducedMotion) {
      renderFrame(false);
    }
  });

  function renderFrame(shouldUpdate = true) {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      if (shouldUpdate) particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.14;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(52, 211, 153, ${alpha})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      }

      if (shouldUpdate && mouse.x !== null && mouse.y !== null) {
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const alpha = (1 - dist / mouse.radius) * 0.25;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(245, 158, 11, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    renderFrame(true);
    requestAnimationFrame(animate);
  }

  if (prefersReducedMotion) {
    renderFrame(false);
  } else {
    animate();
  }
}
