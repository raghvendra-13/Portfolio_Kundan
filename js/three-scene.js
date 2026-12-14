/**
 * Interactive 3D Geometric Centerpiece Subsystem
 * High-DPI Canvas 3D Icosahedron + Nested Octahedron + Orbital Rings
 * Styled in #00E5FF (Cyan), #8B5CF6 (Violet), #A3FFCB (Highlight)
 */

export function init3DScene() {
  const container = document.getElementById("hero-3d-container");
  if (!container) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvas = document.createElement("canvas");
  canvas.className = "hero-3d-canvas";
  container.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = container.clientWidth || 460;
  let height = container.clientHeight || 380;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = container.clientWidth || 460;
    height = container.clientHeight || 380;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();

  let focalLength = Math.min(width, height) * 0.9;
  let scale = Math.min(width, height) * 0.31;

  let rotX = 0.24;
  let rotY = 0.45;
  let rotZ = 0;
  let targetRotX = 0.24;
  let targetRotY = 0.45;
  let isHovered = false;
  let pulseScale = 1;

  function onPointerMove(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const nx = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
    const ny = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
    targetRotY = nx * 0.85;
    targetRotX = -ny * 0.7;
    isHovered = true;
  }

  window.addEventListener(
    "mousemove",
    (e) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 80 &&
        e.clientX <= rect.right + 80 &&
        e.clientY >= rect.top - 80 &&
        e.clientY <= rect.bottom + 80
      ) {
        onPointerMove(e.clientX, e.clientY);
      } else {
        isHovered = false;
      }
    },
    { passive: true }
  );

  canvas.addEventListener("click", () => {
    pulseScale = 1.18;
  });

  // Icosahedron Vertices
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVertices = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ];

  const vertices = rawVertices.map((v) => {
    const len = Math.hypot(v[0], v[1], v[2]);
    return { x: v[0] / len, y: v[1] / len, z: v[2] / len };
  });

  const edges = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z
      );
      if (Math.abs(d - 1.051) < 0.2) {
        edges.push([i, j]);
      }
    }
  }

  // Inner Octahedron
  const coreVertices = [
    { x: 0, y: 0.62, z: 0 },
    { x: 0, y: -0.62, z: 0 },
    { x: 0.62, y: 0, z: 0 },
    { x: -0.62, y: 0, z: 0 },
    { x: 0, y: 0, z: 0.62 },
    { x: 0, y: 0, z: -0.62 }
  ];

  const coreEdges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2]
  ];

  // Orbital Rings
  const ring1Particles = Array.from({ length: 38 }, (_, i) => ({
    angle: (i / 38) * Math.PI * 2,
    radius: 1.52,
    speed: 0.01,
    tilt: 0.45,
    size: (i % 3 === 0 ? 2.1 : 1.3)
  }));

  const ring2Particles = Array.from({ length: 32 }, (_, i) => ({
    angle: (i / 32) * Math.PI * 2,
    radius: 1.82,
    speed: -0.008,
    tilt: -0.52,
    size: (i % 4 === 0 ? 2.2 : 1.3)
  }));

  window.addEventListener(
    "resize",
    () => {
      resizeCanvas();
      scale = Math.min(width, height) * 0.31;
      focalLength = Math.min(width, height) * 0.9;
      if (prefersReducedMotion) drawFrame(false);
    },
    { passive: true }
  );

  function projectPoint(point, rx, ry, rz, currentScale) {
    const x1 = point.x * Math.cos(ry) + point.z * Math.sin(ry);
    const y1 = point.y;
    const z1 = -point.x * Math.sin(ry) + point.z * Math.cos(ry);

    const x2 = x1;
    const y2 = y1 * Math.cos(rx) - z1 * Math.sin(rx);
    const z2 = y1 * Math.sin(rx) + z1 * Math.cos(rx);

    const x3 = x2 * Math.cos(rz) - y2 * Math.sin(rz);
    const y3 = x2 * Math.sin(rz) + y2 * Math.cos(rz);
    const z3 = z2;

    const dist = 3.2;
    const zProj = z3 + dist;
    const factor = focalLength / (zProj > 0.1 ? zProj : 0.1);

    return {
      x: width / 2 + x3 * currentScale * (factor / focalLength),
      y: height / 2 + y3 * currentScale * (factor / focalLength),
      z: z3
    };
  }

  function drawFrame(advance = true) {
    ctx.clearRect(0, 0, width, height);

    if (advance) {
      if (isHovered) {
        rotX += (targetRotX - rotX) * 0.08;
        rotY += (targetRotY - rotY) * 0.08;
      } else {
        rotY += 0.0055;
        rotX += Math.sin(Date.now() * 0.001) * 0.0018;
      }
      rotZ += 0.0012;
      pulseScale += (1 - pulseScale) * 0.08;
    }

    const currentScale = scale * pulseScale;

    // Ambient Radial Glow
    const grad = ctx.createRadialGradient(
      width / 2,
      height / 2,
      10,
      width / 2,
      height / 2,
      currentScale * 1.9
    );
    grad.addColorStop(0, "rgba(16, 185, 129, 0.18)");
    grad.addColorStop(0.55, "rgba(245, 158, 11, 0.08)");
    grad.addColorStop(1, "rgba(7, 7, 9, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const projectedOuter = vertices.map((v) => projectPoint(v, rotX, rotY, rotZ, currentScale));

    // Outer Edges
    for (let i = 0; i < edges.length; i++) {
      const [idxA, idxB] = edges[i];
      const pA = projectedOuter[idxA];
      const pB = projectedOuter[idxB];
      const avgZ = (pA.z + pB.z) / 2;
      const alpha = Math.max(0.18, Math.min(0.85, (avgZ + 1.2) / 2.4));

      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.strokeStyle = `rgba(52, 211, 153, ${alpha * 0.78})`;
      ctx.lineWidth = alpha > 0.5 ? 1.45 : 0.85;
      ctx.stroke();
    }

    // Inner Octahedron
    const projectedCore = coreVertices.map((v) =>
      projectPoint(v, -rotX * 1.2, -rotY * 1.3, rotZ, currentScale * 0.58)
    );
    for (let i = 0; i < coreEdges.length; i++) {
      const [idxA, idxB] = coreEdges[i];
      const pA = projectedCore[idxA];
      const pB = projectedCore[idxB];
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.strokeStyle = "rgba(245, 158, 11, 0.78)";
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    // Outer Nodes
    for (let i = 0; i < projectedOuter.length; i++) {
      const p = projectedOuter[i];
      const alpha = Math.max(0.25, Math.min(0.95, (p.z + 1.2) / 2.4));
      const radius = Math.max(1.8, (p.z + 1.5) * 1.35);

      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? `rgba(167, 243, 208, ${alpha})` : `rgba(250, 250, 250, ${alpha})`;
      ctx.fill();
    }

    // Orbital Rings
    ring1Particles.forEach((p) => {
      if (advance) p.angle += p.speed;
      const rx = Math.cos(p.angle) * p.radius;
      const ry = Math.sin(p.angle) * Math.sin(p.tilt) * p.radius;
      const rz = Math.sin(p.angle) * Math.cos(p.tilt) * p.radius;
      const proj = projectPoint({ x: rx, y: ry, z: rz }, rotX * 0.5, rotY * 0.5, rotZ * 0.3, currentScale);
      const alpha = Math.max(0.2, Math.min(0.85, (proj.z + 2) / 4));
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(52, 211, 153, ${alpha})`;
      ctx.fill();
    });

    ring2Particles.forEach((p) => {
      if (advance) p.angle += p.speed;
      const rx = Math.cos(p.angle) * p.radius;
      const ry = Math.sin(p.angle) * Math.sin(p.tilt) * p.radius;
      const rz = Math.sin(p.angle) * Math.cos(p.tilt) * p.radius;
      const proj = projectPoint({ x: rx, y: ry, z: rz }, rotX * 0.3, -rotY * 0.4, rotZ * 0.5, currentScale);
      const alpha = Math.max(0.2, Math.min(0.8, (proj.z + 2) / 4));
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 158, 11, ${alpha})`;
      ctx.fill();
    });
  }

  function animate() {
    drawFrame(true);
    requestAnimationFrame(animate);
  }

  if (prefersReducedMotion) {
    drawFrame(false);
  } else {
    animate();
  }
}
