"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

/*
  The hero's transformation: the Softee spec sheet, animated.
  Milk pours in → premix pours in → the swirl churns upward → sprinkles land.

  Two renderers, one story:
  - Desktop with WebGL and motion allowed: stylised 3D soft serve.
  - Mobile, reduced motion, or no WebGL: the same beats on an inline SVG.
  Under reduced motion nothing animates — the finished product just stands.

  Steps reported via onStep: 0 milk · 1 premix · 2 churn · 3 sprinkles.
*/

type Props = {
  mode: "sequence" | "idle";
  onStep?: (step: number) => void;
  onComplete?: () => void;
};

const CREAM = "#f6efe4";
const CONE = "#d3a05f";
const SPRINKLE_COLORS = ["#a3487e", "#6b93ab", "#d9b36b", "#9db8a0", "#efe0d8"];

/* Soft-serve lathe profile — ridged bulge stack ending in a tip. */
const PROFILE: Array<[number, number]> = [
  [0.02, 0.0],
  [0.5, 0.0],
  [0.58, 0.1],
  [0.44, 0.2],
  [0.55, 0.3],
  [0.42, 0.42],
  [0.48, 0.52],
  [0.31, 0.64],
  [0.36, 0.74],
  [0.18, 0.86],
  [0.2, 0.94],
  [0.05, 1.06],
  [0.01, 1.12],
];

function buildStream(count: number, color: THREE.Color, sx: number) {
  const pos = new Float32Array(count * 3);
  const life = new Float32Array(count).fill(-1); // <0 = dormant
  const geo = new THREE.BufferGeometry();
  const attr = new THREE.BufferAttribute(pos, 3).setUsage(
    THREE.DynamicDrawUsage,
  );
  geo.setAttribute("position", attr);
  // park dormant grains far away
  for (let i = 0; i < count; i++) pos[i * 3 + 1] = -50;
  const mat = new THREE.PointsMaterial({
    color,
    size: 0.035,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  return {
    points,
    geo,
    mat,
    attr,
    pos,
    life,
    sx,
    rate: 0,
    cursor: 0,
  };
}

type Stream = ReturnType<typeof buildStream>;

function stepStream(s: Stream, dt: number) {
  const n = s.life.length;
  // emit
  const births = s.rate * dt * 220;
  for (let b = 0; b < births; b++) {
    if (Math.random() > births - b && b === Math.floor(births)) break;
    const i = s.cursor;
    s.cursor = (s.cursor + 1) % n;
    s.life[i] = 0;
    s.pos[i * 3] = s.sx + (Math.random() - 0.5) * 0.14;
    s.pos[i * 3 + 1] = 3.1 + Math.random() * 0.3;
    s.pos[i * 3 + 2] = (Math.random() - 0.5) * 0.14;
  }
  // integrate: fall toward the cone mouth at (0, 1.35, 0)
  for (let i = 0; i < n; i++) {
    if (s.life[i] < 0) continue;
    s.life[i] += dt;
    const y = s.pos[i * 3 + 1];
    const pull = (0 - s.pos[i * 3]) * 0.9;
    s.pos[i * 3] += pull * dt;
    s.pos[i * 3 + 1] = y - (1.6 + s.life[i] * 2.2) * dt;
    if (s.pos[i * 3 + 1] < 1.3) {
      s.life[i] = -1;
      s.pos[i * 3 + 1] = -50;
    }
  }
  s.attr.needsUpdate = true;
}

export default function SoftServeScene({ mode, onStep, onComplete }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const host = hostRef.current;
    const svg = svgRef.current;
    if (!host || !svg) return;

    const stage: HTMLDivElement = host;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const wide = window.matchMedia("(min-width: 768px)").matches;

    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      onComplete?.();
    };

    /* ---------- Reduced motion: final state, no animation ---------- */
    if (reduced) {
      svg.classList.add("sv-final");
      finish();
      return;
    }

    let use3D = wide && mode !== "idle" ? true : wide; // idle also 3D on wide
    let renderer: THREE.WebGLRenderer | null = null;
    const canvas = document.createElement("canvas");

    if (use3D) {
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
      } catch {
        use3D = false;
      }
    }

    /* ---------- SVG renderer (mobile / no WebGL) ---------- */
    if (!use3D || !renderer) {
      const q = (sel: string) => svg.querySelectorAll(sel);
      const swirlClip = svg.querySelector<SVGRectElement>(".sv-clip-rect");
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: finish,
      });
      gsap.set(q(".sv-milk, .sv-powder, .sv-sprinkle"), { autoAlpha: 0 });
      if (swirlClip) gsap.set(swirlClip, { attr: { y: 150 } });
      if (mode === "idle") {
        gsap.set(q(".sv-sprinkle"), { autoAlpha: 1 });
        if (swirlClip) gsap.set(swirlClip, { attr: { y: 0 } });
        finish();
        return;
      }
      tl.call(() => onStep?.(0))
        .fromTo(
          q(".sv-milk"),
          { autoAlpha: 0, y: -26 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 },
        )
        .to(q(".sv-milk"), { autoAlpha: 0, y: 16, duration: 0.4 }, "+=0.2")
        .call(() => onStep?.(1))
        .fromTo(
          q(".sv-powder"),
          { autoAlpha: 0, y: -26 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 },
        )
        .to(q(".sv-powder"), { autoAlpha: 0, y: 16, duration: 0.4 }, "+=0.2")
        .call(() => onStep?.(2));
      if (swirlClip) {
        tl.to(swirlClip, {
          attr: { y: 0 },
          duration: 1.4,
          ease: "power1.inOut",
        });
      }
      tl.call(() => onStep?.(3)).fromTo(
        q(".sv-sprinkle"),
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.3, stagger: 0.05 },
      );
      return () => {
        tl.kill();
      };
    }

    /* ---------- 3D renderer ---------- */
    svg.style.display = "none";
    canvas.className = "softserve-canvas";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);
    renderer.localClippingEnabled = true;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 30);
    camera.position.set(0, 1.7, 6.2);
    camera.lookAt(0, 1.15, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xc9b6a8, 1.05));
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(2.5, 4, 3);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xbcd3e6, 0.5);
    fill.position.set(-3, 2, -2);
    scene.add(fill);

    const root = new THREE.Group();
    scene.add(root);

    /* Cone */
    const conePts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.42, 1.18),
      new THREE.Vector2(0.47, 1.22),
      new THREE.Vector2(0.44, 1.28),
    ];
    const cone = new THREE.Mesh(
      new THREE.LatheGeometry(conePts, 48),
      new THREE.MeshStandardMaterial({ color: CONE, roughness: 0.85 }),
    );
    root.add(cone);

    /* Swirl — clipped by a rising world-space plane */
    const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1.28);
    const swirlMat = new THREE.MeshStandardMaterial({
      color: CREAM,
      roughness: 0.55,
      clippingPlanes: [clipPlane],
    });
    const swirl = new THREE.Group();
    const swirlMesh = new THREE.Mesh(
      new THREE.LatheGeometry(
        PROFILE.map(([x, y]) => new THREE.Vector2(x, y)),
        64,
      ),
      swirlMat,
    );
    swirl.add(swirlMesh);
    swirl.position.y = 1.24;
    root.add(swirl);

    /* Sprinkles — land on the upper bulges, ride the swirl group */
    const S = 110;
    const sprinkleGeo = new THREE.CapsuleGeometry(0.016, 0.07, 3, 8);
    const sprinkleMat = new THREE.MeshStandardMaterial({
      roughness: 0.35,
      metalness: 0.15,
      clippingPlanes: [clipPlane],
    });
    const sprinkles = new THREE.InstancedMesh(sprinkleGeo, sprinkleMat, S);
    sprinkles.frustumCulled = false;
    const landing: Array<{
      p: THREE.Vector3;
      q: THREE.Quaternion;
      start: number;
      delay: number;
    }> = [];
    const tmpM = new THREE.Matrix4();
    const tmpQ = new THREE.Quaternion();
    const tmpE = new THREE.Euler();
    const color = new THREE.Color();
    for (let i = 0; i < S; i++) {
      const t = 0.15 + Math.random() * 0.8;
      const seg = Math.min(
        Math.floor(t * (PROFILE.length - 1)),
        PROFILE.length - 2,
      );
      const f = t * (PROFILE.length - 1) - seg;
      const r =
        PROFILE[seg][0] + (PROFILE[seg + 1][0] - PROFILE[seg][0]) * f + 0.015;
      const y = PROFILE[seg][1] + (PROFILE[seg + 1][1] - PROFILE[seg][1]) * f;
      const th = Math.random() * Math.PI * 2;
      landing.push({
        p: new THREE.Vector3(r * Math.cos(th), y, r * Math.sin(th)),
        q: tmpQ
          .setFromEuler(
            tmpE.set(
              Math.random() * Math.PI,
              Math.random() * Math.PI,
              Math.random() * Math.PI,
            ),
          )
          .clone(),
        start: 1.7 + Math.random() * 0.9,
        delay: Math.random() * 0.55,
      });
      sprinkles.setColorAt(
        i,
        color.set(SPRINKLE_COLORS[i % SPRINKLE_COLORS.length]),
      );
    }
    const sprinkleState = { drop: mode === "idle" ? 1 : 0 };
    function layoutSprinkles() {
      for (let i = 0; i < S; i++) {
        const L = landing[i];
        const k = Math.min(
          Math.max((sprinkleState.drop * 1.55 - L.delay) / 1, 0),
          1,
        );
        const e = 1 - (1 - k) ** 3;
        const y = L.p.y + L.start * (1 - e);
        tmpM.compose(
          new THREE.Vector3(L.p.x, y, L.p.z),
          L.q,
          new THREE.Vector3(1, 1, 1),
        );
        sprinkles.setMatrixAt(i, tmpM);
      }
      sprinkles.instanceMatrix.needsUpdate = true;
    }
    layoutSprinkles();
    swirl.add(sprinkles);

    /* Ingredient streams */
    const milk = buildStream(240, new THREE.Color("#c9d8e4"), -0.85);
    const premix = buildStream(240, new THREE.Color("#8d2963"), 0.85);
    root.add(milk.points, premix.points);

    /* State driven by the master timeline */
    const state = {
      clip: mode === "idle" ? 2.6 : 1.28, // world y of the swirl ceiling
      spin: 0,
    };

    let seqTl: gsap.core.Timeline | null = null;
    if (mode === "sequence") {
      seqTl = gsap.timeline({ onComplete: finish });
      seqTl
        .call(() => onStep?.(0))
        .to(milk, { rate: 1, duration: 0.25 })
        .to(milk, { rate: 0, duration: 0.35 }, "+=0.75")
        .call(() => onStep?.(1), undefined, "-=0.2")
        .to(premix, { rate: 1, duration: 0.25 }, "-=0.1")
        .to(premix, { rate: 0, duration: 0.35 }, "+=0.75")
        .call(() => onStep?.(2))
        .to(
          state,
          { clip: 2.6, duration: 1.7, ease: "power1.inOut" },
          "churn",
        )
        .to(state, { spin: Math.PI * 5, duration: 1.9, ease: "power2.out" }, "churn")
        .call(() => onStep?.(3))
        .to(sprinkleState, {
          drop: 1,
          duration: 1.25,
          ease: "none",
          onUpdate: layoutSprinkles,
        });
    } else {
      finish();
    }

    /* Pointer idle interaction */
    let targetRX = 0;
    let targetRY = 0;
    function onPointer(e: PointerEvent) {
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      targetRY = nx * 0.35;
      targetRX = ny * 0.12;
    }
    window.addEventListener("pointermove", onPointer, { passive: true });

    /* Sizing + visibility */
    function resize() {
      const r = stage.getBoundingClientRect();
      if (!renderer || r.width === 0) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(r.width, r.height, false);
      camera.aspect = r.width / r.height;
      camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let inView = true;
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
    io.observe(host);

    let raf = 0;
    let last = performance.now();
    let shown = false;
    const clock = { t: 0 };
    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      if (!inView || document.hidden || !renderer) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock.t += dt;

      stepStream(milk, dt);
      stepStream(premix, dt);
      clipPlane.constant = state.clip;
      swirl.rotation.y = state.spin + clock.t * 0.12;
      root.rotation.y += (targetRY - root.rotation.y) * 0.06;
      root.rotation.x += (targetRX * 0.5 - root.rotation.x) * 0.06;
      root.position.y = Math.sin(clock.t * 0.9) * 0.02;
      // sprinkle shimmer
      sprinkleMat.emissive.setScalar(
        0.08 + Math.sin(clock.t * 2.1) * 0.06,
      );

      renderer.render(scene, camera);
      if (!shown) {
        shown = true;
        requestAnimationFrame(() => canvas.classList.add("is-ready"));
      }
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      seqTl?.kill();
      window.removeEventListener("pointermove", onPointer);
      ro.disconnect();
      io.disconnect();
      [cone, swirlMesh].forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      sprinkleGeo.dispose();
      sprinkleMat.dispose();
      [milk, premix].forEach((s) => {
        s.geo.dispose();
        s.mat.dispose();
      });
      renderer?.dispose();
      canvas.remove();
      svg.style.display = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  return (
    <div
      ref={hostRef}
      className="softserve-stage"
      role="img"
      aria-label="A softy ice-cream cone forming from Vintop premix: milk and premix pour in, the swirl churns upward, sprinkles finish it"
    >
      {/* SVG fallback + mobile renderer — final look, flat and brand-coloured */}
      <svg
        ref={svgRef}
        className="softserve-svg"
        viewBox="0 0 200 260"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="sv-swirl-clip">
            <rect className="sv-clip-rect" x="20" y="0" width="160" height="150" />
          </clipPath>
        </defs>
        {/* milk drops */}
        <g className="sv-milk" fill="#c9d8e4">
          <circle cx="70" cy="26" r="5" />
          <circle cx="82" cy="14" r="4" />
          <circle cx="64" cy="10" r="3" />
        </g>
        {/* premix powder */}
        <g className="sv-powder" fill="var(--brand)">
          <circle cx="128" cy="24" r="3" />
          <circle cx="138" cy="12" r="2.5" />
          <circle cx="120" cy="10" r="2" />
          <circle cx="132" cy="34" r="2" />
        </g>
        {/* cone */}
        <path d="M 62 148 L 100 252 L 138 148 Z" fill={CONE} />
        <path
          d="M 70 160 L 126 190 M 62 176 L 116 206 M 74 148 L 132 176 M 86 218 L 118 196"
          stroke="#b9884e"
          strokeWidth="2.5"
          opacity="0.55"
        />
        {/* swirl, revealed bottom-to-top by the clip rect */}
        <g clipPath="url(#sv-swirl-clip)">
          <g fill={CREAM}>
            <ellipse cx="100" cy="140" rx="46" ry="18" />
            <ellipse cx="100" cy="118" rx="38" ry="16" />
            <ellipse cx="100" cy="97" rx="29" ry="14" />
            <ellipse cx="100" cy="78" rx="20" ry="12" />
            <path d="M 88 62 Q 100 42 112 60 Q 104 52 96 64 Z" />
          </g>
          {/* sprinkles — outer g holds position; GSAP only touches opacity */}
          <g strokeWidth="3.4" strokeLinecap="round">
            {[
              [78, 136, -30, "#a3487e"],
              [116, 132, 20, "#6b93ab"],
              [96, 122, 60, "#d9b36b"],
              [124, 116, -15, "#9db8a0"],
              [82, 112, 35, "#a3487e"],
              [108, 100, -50, "#6b93ab"],
              [90, 92, 15, "#d9b36b"],
              [112, 84, 40, "#a3487e"],
              [97, 74, -25, "#9db8a0"],
            ].map(([x, y, rot, c], i) => (
              <g
                key={i}
                className="sv-sprinkle"
                transform={`translate(${x} ${y}) rotate(${rot})`}
              >
                <line x1={-5} y1={0} x2={5} y2={0} stroke={c as string} />
              </g>
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
