"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/*
  A fine stream of premix powder pouring through the hero — the product
  itself as the visual. CPU-simmed instanced points (≤3.5k), custom soft
  sprite shader. Pointer stirs the air; scrolling drags the column.
  Not mounted at all under prefers-reduced-motion or without WebGL.
*/

/* oklch() token string → THREE.Color (sRGB). Björn Ottosson's matrices. */
function oklchToColor(token: string, fallback: string): THREE.Color {
  const m = token.match(
    /oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*\)/,
  );
  if (!m) return new THREE.Color(fallback);
  const L = parseFloat(m[1]);
  const C = parseFloat(m[2]);
  const H = (parseFloat(m[3]) * Math.PI) / 180;
  const a = C * Math.cos(H);
  const b = C * Math.sin(H);
  const l_ = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const lr = 4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_;
  const lg = -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_;
  const lb = -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_;
  const gamma = (c: number) => {
    const x = Math.min(Math.max(c, 0), 1);
    return x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
  };
  return new THREE.Color(gamma(lr), gamma(lg), gamma(lb));
}

function readTokenColor(name: string, fallback: string): THREE.Color {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return oklchToColor(raw, fallback);
}

const VERT = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aTint;
  uniform float uScale;
  varying float vAlpha;
  varying float vTint;
  void main() {
    vAlpha = aAlpha;
    vTint = aTint;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uScale * (16.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vTint;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = smoothstep(0.5, 0.16, d);
    if (disc < 0.01) discard;
    vec3 col = mix(uColorA, uColorB, vTint);
    gl_FragColor = vec4(col, disc * vAlpha * uOpacity);
  }
`;

export default function PowderScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const stage: HTMLDivElement = host;

    let renderer: THREE.WebGLRenderer;
    const canvas = document.createElement("canvas");
    canvas.className = "powder-canvas";
    canvas.setAttribute("aria-hidden", "true");
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    host.appendChild(canvas);

    const isNarrow = window.innerWidth < 768;
    const POUR = isNarrow ? 1100 : 2600;
    const DUST = isNarrow ? 220 : 550;
    const N = POUR + DUST;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.z = 16;

    /* World extents at z=0 */
    const H = 2 * 16 * Math.tan((38 * Math.PI) / 360);
    let W = H;

    /* Pour column sits at ~72% of viewport width (right of the headline) */
    const pourFrac = () => (window.innerWidth < 1024 ? 0.78 : 0.72);

    const pos = new Float32Array(N * 3);
    const vel = new Float32Array(N * 2);
    const sizes = new Float32Array(N);
    const alphas = new Float32Array(N);
    const tints = new Float32Array(N);
    const seeds = new Float32Array(N);

    const floorY = -H * 0.36;
    const topY = H * 0.55;

    function spawnPour(i: number, prewarmed: boolean) {
      const px = (pourFrac() - 0.5) * W;
      const y = prewarmed
        ? topY - Math.random() * (topY - floorY)
        : topY + Math.random() * 0.4;
      const fall = (topY - y) / (topY - floorY); // 0 at emitter → 1 at floor
      const cone = 0.055 + fall * 0.85;
      pos[i * 3] = px + (Math.random() - 0.5) * 2 * cone;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 1.4;
      vel[i * 2] = (Math.random() - 0.5) * 0.08;
      vel[i * 2 + 1] = -0.35 - Math.random() * 0.5 - fall * 1.1;
      sizes[i] = 2.1 + Math.random() * 2.6;
      alphas[i] = 0;
      tints[i] = Math.random() < 0.12 ? 1 : 0;
      seeds[i] = Math.random() * Math.PI * 2;
    }

    function spawnDust(i: number) {
      pos[i * 3] = (Math.random() - 0.5) * W * 1.1;
      pos[i * 3 + 1] = (Math.random() - 0.5) * H * 1.05;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 3;
      vel[i * 2] = (Math.random() - 0.5) * 0.05;
      vel[i * 2 + 1] = (Math.random() - 0.5) * 0.04;
      sizes[i] = 1.1 + Math.random() * 1.5;
      alphas[i] = 0.12 + Math.random() * 0.25;
      tints[i] = Math.random() < 0.45 ? 1 : 0;
      seeds[i] = Math.random() * Math.PI * 2;
    }

    for (let i = 0; i < POUR; i++) spawnPour(i, true);
    for (let i = POUR; i < N; i++) spawnDust(i);

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pos, 3).setUsage(
      THREE.DynamicDrawUsage,
    );
    const alphaAttr = new THREE.BufferAttribute(alphas, 1).setUsage(
      THREE.DynamicDrawUsage,
    );
    geo.setAttribute("position", posAttr);
    geo.setAttribute("aAlpha", alphaAttr);
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aTint", new THREE.BufferAttribute(tints, 1));

    const isFactory = () =>
      document.documentElement.dataset.theme === "factory";

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uColorA: { value: new THREE.Color("#8d1a5f") },
        uColorB: { value: new THREE.Color("#3b6b8f") },
        uOpacity: { value: 0.8 },
        uScale: { value: 1 },
      },
    });

    function applyTheme() {
      mat.uniforms.uColorA.value = readTokenColor("--brand", "#8d1a5f");
      mat.uniforms.uColorB.value = readTokenColor("--accent", "#3b6b8f");
      mat.blending = isFactory()
        ? THREE.AdditiveBlending
        : THREE.NormalBlending;
      mat.uniforms.uOpacity.value = isFactory() ? 0.9 : 0.75;
      mat.needsUpdate = true;
    }
    applyTheme();

    const themeWatch = new MutationObserver(applyTheme);
    themeWatch.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    scene.add(new THREE.Points(geo, mat));

    /* Pointer wind + scroll drag */
    let px = 1e3;
    let py = 1e3;
    let windX = 0;
    let windY = 0;
    let lastClientX = 0;
    let lastClientY = 0;
    let lastScrollY = window.scrollY;
    let scrollKick = 0;

    function toWorld(clientX: number, clientY: number) {
      const r = stage.getBoundingClientRect();
      return [
        ((clientX - r.left) / r.width - 0.5) * W,
        -((clientY - r.top) / r.height - 0.5) * H,
      ];
    }

    function onPointer(e: PointerEvent) {
      const [wx, wy] = toWorld(e.clientX, e.clientY);
      windX = THREE.MathUtils.clamp((e.clientX - lastClientX) * 0.012, -1, 1);
      windY = THREE.MathUtils.clamp(-(e.clientY - lastClientY) * 0.012, -1, 1);
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      px = wx;
      py = wy;
    }
    function onScroll() {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollKick = THREE.MathUtils.clamp(
        scrollKick + dy * 0.004,
        -0.9,
        0.9,
      );
    }
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    /* Sizing */
    function resize() {
      const r = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(r.width, r.height, false);
      mat.uniforms.uScale.value = dpr;
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
      W = H * camera.aspect;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    /* Visibility gating */
    let inView = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(host);

    let raf = 0;
    let last = performance.now();
    let ready = false;
    const clock = { t: 0 };

    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      if (!inView || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock.t += dt;
      const t = clock.t;

      windX *= 0.92;
      windY *= 0.92;
      scrollKick *= 0.9;

      for (let i = 0; i < N; i++) {
        const ix = i * 3;
        const iv = i * 2;
        let x = pos[ix];
        let y = pos[ix + 1];
        const isPour = i < POUR;

        /* Turbulence — cheap layered sines, unique phase per grain */
        const sway =
          Math.sin(t * 0.9 + seeds[i] + y * 0.7) * (isPour ? 0.16 : 0.05);

        if (isPour) {
          vel[iv + 1] -= 1.6 * dt; // gravity
          if (vel[iv + 1] < -2.4) vel[iv + 1] = -2.4; // powder terminal velocity
        }

        /* Pointer wind within radius */
        const dx = x - px;
        const dyp = y - py;
        const d2 = dx * dx + dyp * dyp;
        if (d2 < 5.5) {
          const f = (1 - d2 / 5.5) * dt;
          vel[iv] += (windX * 3.2 + dx * 0.4) * f;
          vel[iv + 1] += (windY * 3.2 + dyp * 0.4) * f;
        }

        x += (vel[iv] + sway + scrollKick * 0.4) * dt * 2.4;
        y += (vel[iv + 1] + scrollKick * (isPour ? 1.4 : 0.5)) * dt * 2.4;

        vel[iv] *= 0.985;

        if (isPour) {
          /* Fade in at birth, dissolve at the baseline */
          const fall = (topY - y) / (topY - floorY);
          const born = Math.min((fall * 8) ** 2, 1);
          const fade = y < floorY + 0.9 ? Math.max((y - floorY) / 0.9, 0) : 1;
          alphas[i] = 0.7 * born * fade;
          if (y < floorY || x < -W * 0.62 || x > W * 0.62) {
            spawnPour(i, false);
            continue;
          }
        } else {
          /* Ambient dust wraps */
          if (y > H * 0.55) y = -H * 0.55;
          if (y < -H * 0.55) y = H * 0.55;
          if (x > W * 0.58) x = -W * 0.58;
          if (x < -W * 0.58) x = W * 0.58;
        }

        pos[ix] = x;
        pos[ix + 1] = y;
      }

      posAttr.needsUpdate = true;
      alphaAttr.needsUpdate = true;
      renderer.render(scene, camera);

      if (!ready) {
        ready = true;
        requestAnimationFrame(() => canvas.classList.add("is-ready"));
      }
    }
    raf = requestAnimationFrame(tick);

    function onReduce() {
      if (reduced.matches) cleanup();
    }
    reduced.addEventListener("change", onReduce);

    let done = false;
    function cleanup() {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      reduced.removeEventListener("change", onReduce);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      io.disconnect();
      themeWatch.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      canvas.remove();
    }
    return cleanup;
  }, []);

  return <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />;
}
