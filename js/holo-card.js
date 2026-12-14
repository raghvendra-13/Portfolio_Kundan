/**
 * ThreeUI DarkSoulsHoloCard Runtime Controller (Vanilla ES6+ mirror of DarkSoulsHoloCard.tsx)
 * Variant: "ashen-one" (The Ashen One)
 * Canonical source: ./landing-pages/dark-souls-holo-card.html
 */

const DARK_SOULS_HOLO_CARD_VARIANTS = ["ashen-one", "cindermane"];

const DARK_SOULS_DOCUMENTS = {
  "ashen-one": "./landing-pages/dark-souls-holo-card.html",
  cindermane: "./landing-pages/dark-souls-holo-card-cindermane.html"
};

const DARK_SOULS_TITLES = {
  "ashen-one": "Dark Souls Holo Card — The Ashen One",
  cindermane: "Dark Souls Holo Card — Cindermane"
};

export function initHoloCard({ variant = "ashen-one" } = {}) {
  const frame = document.getElementById("holo-shader-frame");
  const statusPill = document.getElementById("holo-state-pill");
  const replayBtn = document.getElementById("holo-replay-btn");
  if (!frame) return;

  const safeVariant = DARK_SOULS_HOLO_CARD_VARIANTS.includes(variant) ? variant : "ashen-one";

  const host = document.createElement("div");
  host.className = "threeui-background dark-souls-holo-card";
  host.setAttribute("role", "group");
  host.setAttribute("aria-label", "Interactive Dark Souls holographic card");
  host.dataset.state = "loading";
  Object.assign(host.style, {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    background: "#050404",
    pointerEvents: "auto"
  });
  frame.appendChild(host);

  let hostVisible = true;
  let documentVisible = typeof document === "undefined" || !document.hidden;
  let ready = false;
  let iframeEl = null;

  function syncState() {
    const mounted = hostVisible && documentVisible;
    const state = !mounted ? "paused" : ready ? "ready" : "loading";
    host.dataset.state = state;

    if (statusPill) {
      statusPill.textContent = state.toUpperCase();
      statusPill.className = `shader-state-pill font-mono state-${state}`;
    }

    if (mounted && !iframeEl) {
      mountIframe();
    } else if (!mounted && iframeEl) {
      iframeEl.remove();
      iframeEl = null;
      ready = false;
      host.dataset.state = "paused";
      if (statusPill) {
        statusPill.textContent = "PAUSED";
        statusPill.className = "shader-state-pill font-mono state-paused";
      }
    }
  }

  function mountIframe() {
    ready = false;
    host.dataset.state = "loading";
    if (statusPill) {
      statusPill.textContent = "LOADING";
      statusPill.className = "shader-state-pill font-mono state-loading";
    }

    const iframe = document.createElement("iframe");
    iframe.title = DARK_SOULS_TITLES[safeVariant];
    iframe.src = DARK_SOULS_DOCUMENTS[safeVariant];
    iframe.setAttribute("sandbox", "allow-scripts");
    iframe.loading = "eager";
    Object.assign(iframe.style, {
      position: "absolute",
      inset: "0",
      display: "block",
      width: "100%",
      height: "100%",
      border: "0",
      background: "#050404",
      opacity: "0",
      pointerEvents: "none",
      transition: "opacity 240ms ease-out"
    });

    iframe.addEventListener("load", () => {
      if (iframe !== iframeEl) return;
      ready = true;
      iframe.style.opacity = "1";
      iframe.style.pointerEvents = "auto";
      host.dataset.state = "ready";
      if (statusPill) {
        statusPill.textContent = "READY";
        statusPill.className = "shader-state-pill font-mono state-ready";
      }
    });

    iframeEl = iframe;
    host.appendChild(iframe);
  }

  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(
      ([entry]) => {
        hostVisible = entry ? entry.isIntersecting : true;
        syncState();
      },
      { rootMargin: "80px" }
    );
    observer.observe(host);
  }

  document.addEventListener("visibilitychange", () => {
    documentVisible = !document.hidden;
    syncState();
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      if (iframeEl) {
        iframeEl.remove();
        iframeEl = null;
      }
      ready = false;
      hostVisible = true;
      mountIframe();
    });
  }

  syncState();
}
