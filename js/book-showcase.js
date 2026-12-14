/**
 * ThreeUI BestsellersBookShowcase Runtime Controller
 * Mirrors LandingPageFrame.tsx + BestsellersBookShowcase props:
 *   headingFont="newsreader"
 *   bodyFont="geist"
 *   headingWeight="500"
 *   bodyWeight="400"
 *   primaryColor="#7ac290"
 *   headingSize={234}
 *   bodySize={18}
 *   headingLetterSpacing={-0.011}
 */

const URL_FRAME_SANDBOX =
  "allow-downloads allow-forms allow-modals allow-popups allow-same-origin allow-scripts";

const CONFIGURED_PROPS = {
  title: "Field Manuals — Tools for Thought",
  sourceUrl: "./landing-pages/bestsellers-book-showcase.html",
  headingFont: "newsreader",
  bodyFont: "geist",
  headingWeight: "500",
  bodyWeight: "400",
  primaryColor: "#7ac290",
  headingSize: 234,
  bodySize: 18,
  headingLetterSpacing: -0.011
};

function applyBookCustomization(iframe, cfg) {
  let doc;
  try {
    doc = iframe?.contentDocument;
  } catch {
    return;
  }
  if (!doc || !doc.head) return;

  if (!doc.getElementById("threeui-custom-fonts")) {
    const fontLink = doc.createElement("link");
    fontLink.id = "threeui-custom-fonts";
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400..700;1,6..72,400..700&display=swap";
    doc.head.appendChild(fontLink);
  }

  let styleEl = doc.getElementById("threeui-page-customization");
  if (!styleEl) {
    styleEl = doc.createElement("style");
    styleEl.id = "threeui-page-customization";
    doc.head.appendChild(styleEl);
  }

  const headingFontCss = `"Newsreader", Georgia, serif`;
  const bodyFontCss = `"Geist", -apple-system, BlinkMacSystemFont, sans-serif`;

  styleEl.textContent = `
    :root {
      --pink: ${cfg.primaryColor};
      --pink-bright: #9dd8b0;
      --serif: ${headingFontCss};
    }

    body {
      font-family: ${bodyFontCss} !important;
      font-weight: ${cfg.bodyWeight} !important;
      font-size: ${cfg.bodySize}px !important;
    }

    .brand,
    .hero-word,
    .detail-title,
    .menu-link,
    .cover-title,
    .cover-kicker,
    .cover-subtitle,
    .doc-label,
    .open-badge {
      font-family: ${headingFontCss} !important;
      font-weight: ${cfg.headingWeight} !important;
      letter-spacing: ${cfg.headingLetterSpacing}em !important;
    }

    .hero-word {
      font-size: clamp(112px, 16.5vw, ${cfg.headingSize}px) !important;
      color: ${cfg.primaryColor} !important;
    }

    .detail-description {
      font-size: clamp(15px, 1.25vw, ${cfg.bodySize}px) !important;
      font-weight: ${cfg.bodyWeight} !important;
    }

    .detail-scroll {
      max-height: max(180px, calc(100svh - 425px)) !important;
    }

    @media (max-width: 900px) {
      .hero-word {
        font-size: clamp(92px, 24vw, 172px) !important;
      }
    }
  `;
}

export function initBookShowcase() {
  const frame = document.getElementById("book-showcase-frame");
  const statusPill = document.getElementById("book-state-pill");
  const expandBtn = document.getElementById("book-expand-btn");
  const shell = document.getElementById("hero-book-showcase");
  if (!frame) return;

  const host = document.createElement("div");
  host.className = "threeui-background landing-page-frame";
  host.dataset.state = "loading";
  Object.assign(host.style, {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    background: "#080808",
    pointerEvents: "auto"
  });
  frame.appendChild(host);

  const iframe = document.createElement("iframe");
  iframe.title = CONFIGURED_PROPS.title;
  iframe.src = CONFIGURED_PROPS.sourceUrl;
  iframe.setAttribute("sandbox", URL_FRAME_SANDBOX);
  iframe.loading = "eager";
  Object.assign(iframe.style, {
    position: "absolute",
    inset: "0",
    display: "block",
    width: "100%",
    height: "100%",
    border: "0",
    background: "#080808",
    opacity: "1",
    pointerEvents: "auto"
  });

  iframe.addEventListener("load", () => {
    applyBookCustomization(iframe, CONFIGURED_PROPS);
    host.dataset.state = "ready";
    if (statusPill) {
      statusPill.textContent = "INTERACTIVE";
      statusPill.className = "shader-state-pill font-mono state-ready";
    }
  });

  host.appendChild(iframe);

  if (expandBtn && shell) {
    expandBtn.addEventListener("click", () => {
      const expanded = shell.classList.toggle("is-expanded");
      expandBtn.textContent = expanded ? "Exit Full View" : "Expand Library";
      document.body.style.overflow = expanded ? "hidden" : "";
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && shell.classList.contains("is-expanded")) {
        // Let inner iframe handle modal/menu Escape first unless user clicks Exit or container is expanded
        shell.classList.remove("is-expanded");
        expandBtn.textContent = "Expand Library";
        document.body.style.overflow = "";
      }
    });
  }
}
