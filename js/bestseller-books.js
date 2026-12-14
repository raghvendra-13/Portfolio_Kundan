/**
 * ThreeUI BestsellerBooks Runtime Host (Vanilla ES6+ mirror of BestsellerBooks.tsx & BookAssetHost.tsx)
 * Source: ./3d-assets/books/bestsellers/preview.html
 */

export function initBestsellerBooks({
  edition,
  controls = true,
  background = "dark",
  open = false
} = {}) {
  const frame = document.getElementById("bestseller-books-frame");
  const statusPill = document.getElementById("bestseller-books-pill");
  if (!frame) return;

  const kind = "bestsellers";
  const title = "Bestseller Books";
  const params = new URLSearchParams({
    controls: String(controls),
    background,
    open: String(open),
    ...(edition ? { edition } : {})
  });
  const src = `./3d-assets/books/${kind}/preview.html?${params.toString()}`;

  const host = document.createElement("div");
  host.className = "threeui-background book-asset";
  host.setAttribute("role", "group");
  host.setAttribute("aria-label", title);
  host.dataset.state = "loading";
  Object.assign(host.style, {
    position: "relative",
    overflow: "hidden",
    background:
      background === "transparent"
        ? "transparent"
        : background === "light"
          ? "#e5ded0"
          : "#1d1b1b",
    pointerEvents: "auto"
  });
  frame.appendChild(host);

  let visible = true;
  let awake = typeof document === "undefined" || !document.hidden;
  let state = "loading";
  let iframeEl = null;

  function updatePill(nextState) {
    if (!statusPill) return;
    statusPill.textContent = nextState.toUpperCase();
    statusPill.className = `shader-state-pill font-mono state-${nextState}`;
  }

  function syncMount() {
    const mounted = visible && awake;
    host.dataset.state = mounted ? state : "paused";
    updatePill(mounted ? state : "paused");

    if (mounted && !iframeEl) {
      state = "loading";
      host.dataset.state = "loading";
      updatePill("loading");

      const iframe = document.createElement("iframe");
      iframe.title = title;
      iframe.src = src;
      iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");
      Object.assign(iframe.style, {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        border: 0,
        pointerEvents: "auto"
      });
      iframeEl = iframe;
      host.appendChild(iframe);
    } else if (!mounted && iframeEl) {
      iframeEl.remove();
      iframeEl = null;
      state = "loading";
    }
  }

  window.addEventListener("message", (event) => {
    if (
      iframeEl &&
      event.source === iframeEl.contentWindow &&
      event.data?.type === "book-asset" &&
      event.data.kind === kind &&
      (event.data.state === "ready" || event.data.state === "error")
    ) {
      state = event.data.state;
      if (visible && awake) {
        host.dataset.state = state;
        updatePill(state);
      }
    }
  });

  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry ? entry.isIntersecting : true;
        syncMount();
      },
      { rootMargin: "80px" }
    );
    observer.observe(host);
  }

  document.addEventListener("visibilitychange", () => {
    awake = !document.hidden;
    syncMount();
  });

  syncMount();
}
