/**
 * Subtle 3D Perspective Card Tilt & Specular Glare Subsystem
 * Respects touch devices and prefers-reduced-motion.
 */

export function init3DCardTilt() {
  if (
    window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const cardSelectors = [
    ".project-card",
    ".skill-card",
    ".glass-card",
    ".terminal-card"
  ];

  function applyTiltToElement(card) {
    if (card.__has3dTilt) return;
    card.__has3dTilt = true;

    let glare = card.querySelector(".card-glare");
    if (!glare) {
      glare = document.createElement("div");
      glare.className = "card-glare";
      card.appendChild(glare);
    }

    let isHovering = false;
    let maxTilt = 4.5;
    if (card.classList.contains("terminal-card")) maxTilt = 2.5;
    if (card.classList.contains("contact-channels-card") || card.classList.contains("about-main-card")) maxTilt = 2.2;

    card.addEventListener("mouseenter", () => {
      isHovering = true;
      card.style.transition = "transform 0.12s ease-out, border-color 0.25s ease, box-shadow 0.25s ease";
      glare.style.opacity = "1";
    });

    card.addEventListener(
      "mousemove",
      (e) => {
        if (!isHovering) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;

        const normX = (x - cx) / (cx || 1);
        const normY = (y - cy) / (cy || 1);

        const rotX = -normY * maxTilt;
        const rotY = normX * maxTilt;

        card.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-2px)`;
        card.style.setProperty("--mouse-x", `${((x / rect.width) * 100).toFixed(1)}%`);
        card.style.setProperty("--mouse-y", `${((y / rect.height) * 100).toFixed(1)}%`);

        const glarePercentX = (x / rect.width) * 100;
        const glarePercentY = (y / rect.height) * 100;
        glare.style.background = `radial-gradient(circle at ${glarePercentX.toFixed(1)}% ${glarePercentY.toFixed(1)}%, rgba(255, 255, 255, 0.08) 0%, rgba(52, 211, 153, 0.08) 38%, rgba(0, 0, 0, 0) 68%)`;
      },
      { passive: true }
    );

    card.addEventListener("mouseleave", () => {
      isHovering = false;
      card.style.transition = "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease";
      card.style.transform = "";
      glare.style.opacity = "0";
    });
  }

  function attachAll() {
    cardSelectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach(applyTiltToElement);
    });
  }

  attachAll();

  const observer = new MutationObserver(attachAll);
  const mainContainer = document.querySelector("main") || document.body;
  observer.observe(mainContainer, { childList: true, subtree: true });
}
