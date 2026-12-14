/**
 * ThreeUI PortalFieldCollection Runtime Controller (Variant: "flow-field")
 * Mirrors NeuformBatchEffects.tsx (`FlowField` / `PortalFieldCollection`)
 * Configured props:
 *   variant="flow-field", speed=1.00, size=1.00, length=1.00,
 *   density=1.00, opacity=1.00, hue=0, saturation=1.00, brightness=1.00
 *
 * Enhanced with real-time parent-to-iframe pointer forwarding so the 2,500
 * warm amber, gold, and coral simplex-noise particles react to cursor movement
 * anywhere over the portfolio.
 */

const CONFIGURED_FLOW_PROPS = {
  variant: "flow-field",
  speed: 1.0,
  size: 1.0,
  length: 1.0,
  density: 1.0,
  opacity: 1.0,
  hue: 0,
  saturation: 1.0,
  brightness: 1.0
};

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function scaleCount(base, density, minimum = 1) {
  return Math.max(minimum, Math.round(base * density));
}

function patchFlowFieldSource(source, { size, length, density }) {
  return source
    .replace(/<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js[^>]*><\/script>/, "")
    .replace("const PARTICLE_COUNT = 2500;", `const PARTICLE_COUNT = ${scaleCount(2500, density, 300)};`)
    .replace("let NOISE_SCALE = 0.0025;", `let NOISE_SCALE = ${Number((0.0025 / length).toFixed(6))};`)
    .replace("time += 0.0008;", "time += 0.0008 * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);")
    .replace(
      "let vx = Math.cos(angle) * p.speed * SPEED;",
      "let vx = Math.cos(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);"
    )
    .replace(
      "let vy = Math.sin(angle) * p.speed * SPEED;",
      "let vy = Math.sin(angle) * p.speed * SPEED * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||0);"
    )
    .replace("ctx.lineWidth = p.size;", `ctx.lineWidth = p.size * ${Number(size.toFixed(3))};`);
}

function buildFocusedFlowDocument(rawSource, props) {
  const safeSpeed = clamp(props.speed, 0, 3);
  const safeSize = clamp(props.size, 0.05, 200);
  const safeLength = clamp(props.length, 0.35, 2.5);
  const safeDensity = clamp(props.density, 0.25, 2.5);
  const safeOpacity = clamp(props.opacity, 0.05, 1);

  const background = "#0a0a0a";
  const targets = [{ selector: "#canvas", role: "background" }];
  const targetJson = JSON.stringify(targets).replace(/</g, "\\u003c");
  const controlsJson = JSON.stringify({
    mode: "dark",
    speed: safeSpeed,
    size: safeSize,
    gap: 2,
    length: safeLength,
    density: safeDensity,
    strokeWidth: 1,
    opacity: safeOpacity
  }).replace(/</g, "\\u003c");

  const patchedSource = patchFlowFieldSource(rawSource, {
    size: safeSize,
    length: safeLength,
    density: safeDensity
  });

  const focusStyle = `<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${background} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
</style>`;

  const controlScript = `<script data-threeui-controls>
(function () {
  var controls = ${controlsJson};
  window.__SF_CONTROLS = controls;
  var origin = performance.now();
  var virtual = 0;
  var last = origin;
  var performanceNow = performance.now.bind(performance);
  var dateNow = Date.now.bind(Date);
  var dateOrigin = dateNow();
  performance.now = function () {
    var real = performanceNow();
    virtual += (real - last) * (controls.speed || 0);
    last = real;
    return origin + virtual;
  };
  Date.now = function () {
    return dateOrigin + (performance.now() - origin);
  };
  var raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = function (callback) {
    return raf(function () {
      callback(performance.now());
    });
  };
  function applyVisual() {
    var opacity = controls.opacity == null ? 1 : controls.opacity;
    Array.prototype.forEach.call(document.querySelectorAll('[data-threeui-role]'), function (element) {
      element.style.opacity = String(opacity);
    });
  }
  window.addEventListener('message', function (event) {
    if (!event.data) return;
    if (event.data.type === 'threeui-controls') {
      var next = event.data.controls || {};
      Object.keys(next).forEach(function (key) { controls[key] = next[key]; });
      applyVisual();
    }
    if (event.data.type === 'threeui-pointer') {
      if (event.data.active) {
        window.dispatchEvent(new MouseEvent('mousemove', { clientX: event.data.x, clientY: event.data.y }));
      } else {
        window.dispatchEvent(new Event('mouseleave'));
      }
    }
  });
  window.__SF_APPLY_CONTROLS = applyVisual;
})();
</script>`;

  const focusScript = `<script data-threeui-focus>
(function () {
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${targetJson};
    var roots = [];
    specs.forEach(function (spec) {
      var element = document.querySelector(spec.selector);
      if (!element) return;
      element.setAttribute('data-threeui-role', spec.role);
      if (!roots.some(function (root) { return root.contains(element); })) roots.push(element);
    });
    if (!roots.length) return;
    isolated = true;
    roots.forEach(function (root) { document.body.appendChild(root); });
    Array.prototype.slice.call(document.body.children).forEach(function (child) {
      if (!child.hasAttribute('data-threeui-role') && child.tagName !== 'SCRIPT') {
        child.setAttribute('data-threeui-residual', '');
      }
    });
    document.body.setAttribute('data-threeui-ready', '');
    if (window.__SF_APPLY_CONTROLS) window.__SF_APPLY_CONTROLS();
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  }
  function scheduleIsolation() { setTimeout(isolate, 60); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleIsolation, { once: true });
  else scheduleIsolation();
  window.addEventListener('load', isolate, { once: true });
})();
</script>`;

  return patchedSource
    .replace(/<head([^>]*)>/i, `<head$1>${controlScript}${focusStyle}`)
    .replace(/<\/body>/i, `${focusScript}</body>`);
}

export async function initFlowFieldBackground(overrides = {}) {
  const container = document.getElementById("bg-canvas-container");
  if (!container) return;

  const props = { ...CONFIGURED_FLOW_PROPS, ...overrides };
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const activeSpeed = prefersReducedMotion ? 0 : props.speed;

  let rawSource = "";
  try {
    const res = await fetch("./src/shaders/neuform-isolated/sources/flow-field.html");
    if (res.ok) rawSource = await res.text();
  } catch {
    // Graceful fallback handled below
  }

  if (!rawSource) return false;

  const srcDoc = buildFocusedFlowDocument(rawSource, { ...props, speed: activeSpeed });

  const frameWrap = document.createElement("div");
  frameWrap.className = "shader-frame flow-field-bg-frame";
  frameWrap.setAttribute("aria-hidden", "true");

  const filterParts = [];
  if (props.hue !== 0) filterParts.push(`hue-rotate(${props.hue}deg)`);
  if (props.saturation !== 1) filterParts.push(`saturate(${props.saturation})`);
  if (props.brightness !== 1) filterParts.push(`brightness(${props.brightness})`);

  const iframe = document.createElement("iframe");
  iframe.title = "Flow Field";
  iframe.srcdoc = srcDoc;
  iframe.setAttribute("sandbox", "allow-scripts");
  iframe.loading = "eager";
  Object.assign(iframe.style, {
    display: "block",
    width: "100%",
    height: "100%",
    border: "0",
    background: "#0a0a0a",
    pointerEvents: "none",
    ...(filterParts.length ? { filter: filterParts.join(" ") } : {})
  });

  frameWrap.appendChild(iframe);
  container.appendChild(frameWrap);

  // Forward parent cursor coordinates so particles ripple around the cursor anywhere on the page
  if (!prefersReducedMotion) {
    let rafPending = false;
    let lastX = -9999;
    let lastY = -9999;

    window.addEventListener(
      "mousemove",
      (e) => {
        lastX = e.clientX;
        lastY = e.clientY;
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          iframe.contentWindow?.postMessage(
            { type: "threeui-pointer", active: true, x: lastX, y: lastY },
            "*"
          );
        });
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      iframe.contentWindow?.postMessage({ type: "threeui-pointer", active: false }, "*");
    });

    // Pause animation smoothly when tab is hidden
    document.addEventListener("visibilitychange", () => {
      const nextSpeed = document.hidden ? 0 : activeSpeed;
      iframe.contentWindow?.postMessage(
        {
          type: "threeui-controls",
          controls: { ...props, speed: nextSpeed }
        },
        "*"
      );
    });
  }

  return true;
}
