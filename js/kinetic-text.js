/**
 * Kinetic Split-Text & Inline Geometric Motif Animator
 * Preserves whole words (.kt-word) so words never break mid-word, while animating
 * each character (.kt-char) and inline geometric SVG shape (.kt-shape) in sequence.
 */

export function initKineticText() {
  const targets = document.querySelectorAll("[data-kinetic-text]");
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  targets.forEach((root) => {
    const items = [];

    function walkAndSplit(node, wrapperClass = "") {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = (node.textContent || "").replace(/[\r\n]+/g, " ");
        const tokens = text.split(/( +)/);
        const frag = document.createDocumentFragment();

        for (const token of tokens) {
          if (!token) continue;
          if (/^ +$/.test(token)) {
            frag.appendChild(document.createTextNode(" "));
            continue;
          }

          // Wrap each word in .kt-word so line breaks only happen between words
          const wordSpan = document.createElement("span");
          wordSpan.className = "kt-word";
          for (const ch of token) {
            const charSpan = document.createElement("span");
            charSpan.className = wrapperClass ? `kt-char ${wrapperClass}` : "kt-char";
            charSpan.textContent = ch;
            if (prefersReducedMotion) {
              charSpan.classList.add("is-in");
            }
            wordSpan.appendChild(charSpan);
            items.push({ el: charSpan, type: "char" });
          }
          frag.appendChild(wordSpan);
        }
        node.parentNode.replaceChild(frag, node);
        return;
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.classList.contains("kt-shape")) {
          if (prefersReducedMotion) {
            node.classList.add("is-in");
          }
          items.push({ el: node, type: "shape" });
          return;
        }
        const nextClass = node.classList.contains("gradient-text")
          ? `${wrapperClass} gradient-char`.trim()
          : wrapperClass;
        const children = Array.from(node.childNodes);
        children.forEach((child) => walkAndSplit(child, nextClass));
      }
    }

    Array.from(root.childNodes).forEach((child) => walkAndSplit(child));

    if (prefersReducedMotion) return;

    let delayMs = 40;
    items.forEach((item) => {
      item.el.style.transitionDelay = `${delayMs}ms`;
      delayMs += item.type === "shape" ? 52 : 22;
    });

    function playReveal() {
      items.forEach((item) => item.el.classList.remove("is-in"));
      void root.offsetWidth;
      requestAnimationFrame(() => {
        items.forEach((item) => item.el.classList.add("is-in"));
      });
    }

    window.addEventListener("portfolio:boot-complete", playReveal);

    const bootScreen = document.getElementById("boot-screen");
    if (!bootScreen || bootScreen.classList.contains("boot-done") || bootScreen.style.display === "none") {
      setTimeout(playReveal, 120);
    }
  });
}
