/**
 * Canvas Particle Constellation & Matrix Rain Background
 * RAGHVENDRA.OS Background Subsystem
 */

export function initBackground() {
  const container = document.getElementById("bg-canvas-container");
  if (!container) return;

  // Particle Canvas Setup
  const canvas = document.createElement("canvas");
  canvas.id = "particle-canvas";
  container.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  // Matrix Canvas Setup
  const matrixCanvas = document.getElementById("matrix-canvas");
  const matrixCtx = matrixCanvas ? matrixCanvas.getContext("2d") : null;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  if (matrixCanvas) {
    matrixCanvas.width = width;
    matrixCanvas.height = height;
  }

  // Particle Config
  const particles = [];
  const particleCount = Math.min(Math.floor((width * height) / 14000), 85);
  const maxDistance = 140;
  const mouse = { x: null, y: null, radius: 160 };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.65;
      this.vy = (Math.random() - 0.5) * 0.65;
      this.radius = Math.random() * 1.8 + 1;
      this.baseAlpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;

      // Mouse Proximity Interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 242, 254, ${this.baseAlpha})`;
      ctx.shadowColor = "rgba(0, 242, 254, 0.8)";
      ctx.shadowBlur = 6;
      ctx.fill();
    }
  }

  // Initialize Particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Mouse & Touch Interaction
  mouse.radius = width < 768 ? 90 : 160;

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

  window.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches.length > 0) {
      handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches.length > 0) {
      handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener("touchend", handlePointerLeave, { passive: true });
  window.addEventListener("touchcancel", handlePointerLeave, { passive: true });

  // Matrix Rain Mode Setup
  let updateMatrixDimensions = () => {};
  if (matrixCanvas && matrixCtx) {
    const chars = "0101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[];:=+*~#";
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
      if (matrixActive) {
        matrixCtx.fillStyle = "rgba(5, 7, 10, 0.1)";
        matrixCtx.fillRect(0, 0, width, height);

        matrixCtx.fillStyle = "#00f2fe";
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
      requestAnimationFrame(drawMatrix);
    }

    drawMatrix();
  }

  // Resize handler
  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    mouse.radius = width < 768 ? 90 : 160;

    if (matrixCanvas) {
      matrixCanvas.width = width;
      matrixCanvas.height = height;
      updateMatrixDimensions();
    }

    // Keep particles inside new viewport bounds
    for (let i = 0; i < particles.length; i++) {
      if (particles[i].x > width) particles[i].x = Math.random() * width;
      if (particles[i].y > height) particles[i].y = Math.random() * height;
    }
  });

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.22;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      // Connect to mouse or touch pointer
      if (mouse.x !== null && mouse.y !== null) {
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const alpha = (1 - dist / mouse.radius) * 0.4;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}
