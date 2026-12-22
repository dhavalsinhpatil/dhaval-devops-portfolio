"use client";

import { useEffect, useRef, useState } from "react";
import { TechIcon } from "./techIcons";

// icosphere: subdivide an icosahedron, return triangles as [v0,v1,v2]
function build(level) {
  const t = (1 + Math.sqrt(5)) / 2;
  let v = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map((p) => norm(p));
  let f = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  for (let l = 0; l < level; l++) {
    const cache = new Map();
    const mid = (a, b) => {
      const k = a < b ? a + "_" + b : b + "_" + a;
      if (cache.has(k)) return cache.get(k);
      v.push(norm([(v[a][0] + v[b][0]) / 2, (v[a][1] + v[b][1]) / 2, (v[a][2] + v[b][2]) / 2]));
      cache.set(k, v.length - 1);
      return v.length - 1;
    };
    const nf = [];
    for (const [a, b, c] of f) {
      const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a);
      nf.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    f = nf;
  }
  return f.map((tri) => tri.map((i) => v[i]));
}
function norm([x, y, z]) {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
}

// seeded random so server/client shard layout is stable
function rng(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const SKILLS = [
  "React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Redux Toolkit", "Tailwind CSS", "Material UI",
  "Jest", "React Testing Library", "GraphQL", "Node.js", "Python", "Git", "Webpack",
];
const LABEL = { "JavaScript (ES6+)": "JavaScript", "Redux Toolkit": "Redux", "Tailwind CSS": "Tailwind", "React Testing Library": "RTL" };
const NAME = "Pratik";

const sstep = (t) => {
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  return t * t * (3 - 2 * t);
};

export default function Sphere() {
  const ref = useRef(null);
  const wrapRef = useRef(null);
  const pinRef = useRef(false);
  const [open, setOpen] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const wrap = wrapRef.current;
    const hero = canvas.closest(".hero");
    const ctx = canvas.getContext("2d");
    const rand = rng(11);

    const tris = build(2);
    const N = tris.length;
    const V = new Float32Array(N * 9);
    const C = new Float32Array(N * 3);
    const NR = new Float32Array(N * 3);
    const FLY = new Float32Array(N);
    const DLY = new Float32Array(N);
    const TH = new Float32Array(N);
    const WHITE = new Uint8Array(N);
    tris.forEach((tri, i) => {
      const c = [0, 1, 2].map((k) => (tri[0][k] + tri[1][k] + tri[2][k]) / 3);
      const n = norm(c);
      const push = 1;
      const shrink = 0.965 + rand() * 0.02;
      const cen = [0, 0, 0];
      for (let v = 0; v < 3; v++)
        for (let k = 0; k < 3; k++) {
          const x = (c[k] + (tri[v][k] - c[k]) * shrink) * push;
          V[i * 9 + v * 3 + k] = x;
          cen[k] += x / 3;
        }
      C.set(cen, i * 3);
      NR.set(n, i * 3);
      FLY[i] = 0.7 + rand() * 1.1;
      DLY[i] = rand();
      TH[i] = rand() * 6.283;
      WHITE[i] = rand() < 0.72 ? 1 : 0;
    });
    const PX = new Float32Array(N * 6);
    const TI = new Float32Array(N);
    const Z = new Float32Array(N);
    const LT = new Float32Array(N);
    const RIM = new Float32Array(N);
    const TX = new Float32Array(N);
    const TY = new Float32Array(N);
    const order = Array.from({ length: N }, (_, i) => i);
    // shards sorted left→right, so each flies to a nearby spot of the name
    const byX = Array.from({ length: N }, (_, i) => i).sort((a, b) => NR[a * 3] - NR[b * 3] || NR[a * 3 + 1] - NR[b * 3 + 1]);

    let w = 0, h = 0, edge = 4, textFs = 0, nameY = 0, textFam = "sans-serif", raf, visible = true, ang = 0.6, e = 0, isOpen = false, last = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx = 0, my = 0, tx = 0, ty = 0;

    // sample the name's letters into N target points
    const makeTargets = () => {
      if (!w) return;
      const off = document.createElement("canvas");
      off.width = Math.ceil(w); off.height = Math.ceil(h);
      const c = off.getContext("2d", { willReadFrequently: true });
      const fam = getComputedStyle(canvas).fontFamily;
      c.font = `800 100px ${fam}`;
      const fs = (100 * w * 0.88) / c.measureText(NAME).width;
      textFs = fs; textFam = fam;
      c.font = `800 ${fs}px ${fam}`;
      c.textAlign = "center"; c.textBaseline = "middle";
      // tall (phone) canvas: name sits near the top, no dead space above it
      nameY = w / h > 0.95 ? h * 0.3 : Math.max(fs * 0.85 + 8, (h - (fs + 390)) / 2 + fs * 0.7);
      wrap.style.setProperty("--nb", nameY + fs * 0.5 + "px");
      c.fillText(NAME, w / 2, nameY);
      const d = c.getImageData(0, 0, off.width, off.height).data;
      const pts = [];
      for (let y = 0; y < off.height; y++)
        for (let x = 0; x < off.width; x++) if (d[(y * off.width + x) * 4 + 3] > 128) pts.push(x, y);
      const count = pts.length / 2;
      if (!count) return;
      const r2 = rng(5);
      const pick = [];
      for (let i = 0; i < N; i++) pick.push(Math.floor(r2() * count));
      pick.sort((a, b) => pts[a * 2] - pts[b * 2]);
      for (let j = 0; j < N; j++) {
        const i = byX[j];
        TX[i] = pts[pick[j] * 2] + (r2() - 0.5);
        TY[i] = pts[pick[j] * 2 + 1] + (r2() - 0.5);
      }
      edge = 1.55 * Math.sqrt(count / N);
    };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeTargets();
    };

    const L = norm([-0.5, 0.7, 0.9]);
    const draw = (e) => {
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.36;
      const cx = w / 2, cy = h / 2;
      const a = sstep(e / 0.45);
      const u = sstep((e - 0.3) / 0.7);

      const ca0 = Math.cos(ang * (1 - u)), sa0 = Math.sin(ang * (1 - u));
      const cb0 = Math.cos((0.35 + ty) * (1 - u)), sb0 = Math.sin((0.35 + ty) * (1 - u));
      const sc = 1 - a * 0.2;
      const off = tx * 0.05;
      const rr = edge / 1.732;

      // glowing core dims out as the shell breaks
      const ca = (1 - u) * (1 - a * 0.6);
      if (ca > 0.01) {
        ctx.globalAlpha = ca;
        const cr = R * (0.98 - a * 0.3);
        const g = ctx.createRadialGradient(cx - cr * 0.15, cy - cr * 0.2, cr * 0.05, cx, cy, cr * 1.05);
        g.addColorStop(0, "#ffb27a");
        g.addColorStop(0.45, "#ff6a2b");
        g.addColorStop(1, "#7a1f08");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, cr, 0, 7); ctx.fill();
        ctx.globalAlpha = 1;
      }

      for (let i = 0; i < N; i++) {
        const raw = (u - DLY[i] * 0.4) / 0.6;
        const ti = sstep(raw);
        TI[i] = ti;
        const k = 1 + a * FLY[i] * 0.3;
        const c0x = C[i * 3] * k, c0y = C[i * 3 + 1] * k, c0z = C[i * 3 + 2] * k;
        let zs = 0;
        for (let v = 0; v < 3; v++) {
          const o = i * 9 + v * 3;
          const x = c0x + (V[o] - C[i * 3]) * sc;
          const y = c0y + (V[o + 1] - C[i * 3 + 1]) * sc;
          const z = c0z + (V[o + 2] - C[i * 3 + 2]) * sc;
          const x1 = x * ca0 + z * sa0, z1 = -x * sa0 + z * ca0;
          const y2 = y * cb0 - z1 * sb0, z2 = y * sb0 + z1 * cb0;
          const sx = cx + (x1 + off) * R, sy = cy - y2 * R;
          const th = TH[i] + v * 2.094;
          const rs = rr * (1 - ti);
          const fx = TX[i] + Math.cos(th) * rs, fy = TY[i] + Math.sin(th) * rs;
          PX[i * 6 + v * 2] = sx + (fx - sx) * ti;
          PX[i * 6 + v * 2 + 1] = sy + (fy - sy) * ti;
          zs += z2;
        }
        Z[i] = zs / 3;
        const nx = NR[i * 3], ny = NR[i * 3 + 1], nz = NR[i * 3 + 2];
        const n1x = nx * ca0 + nz * sa0, n1z = -nx * sa0 + nz * ca0;
        const n2z = ny * sb0 + n1z * cb0;
        LT[i] = Math.max(0, n1x * L[0] + (ny * cb0 - n1z * sb0) * L[1] + n2z * L[2]);
        RIM[i] = Math.pow(1 - Math.min(1, Math.max(0, n2z)), 2.2) * (1 - ti);
      }
      order.sort((p, q) => Z[p] - Z[q]);

      const tA = sstep((u - 0.5) / 0.3);
      ctx.lineWidth = 1;
      for (let j = 0; j < N; j++) {
        const i = order[j];
        if (tA >= 1) break;
        const ti = TI[i];
        ctx.globalAlpha = 1 - tA;
        const back = Z[i] < -0.15 && ti < 0.02;
        const lt = LT[i];
        const b = 12 + lt * 52 + Math.pow(lt, 8) * 70;
        let r = b + RIM[i] * 150, g = b + RIM[i] * 48, bl = b + 4;
        if (back) { r = 18; g = 18; bl = 20; }
        if (ti > 0) {
          const tr = WHITE[i] ? 244 : 255, tg = WHITE[i] ? 244 : 90, tb = WHITE[i] ? 245 : 31;
          r += (tr - r) * ti; g += (tg - g) * ti; bl += (tb - bl) * ti;
        }
        ctx.beginPath();
        ctx.moveTo(PX[i * 6], PX[i * 6 + 1]);
        ctx.lineTo(PX[i * 6 + 2], PX[i * 6 + 3]);
        ctx.lineTo(PX[i * 6 + 4], PX[i * 6 + 5]);
        ctx.closePath();
        ctx.fillStyle = `rgb(${r | 0},${g | 0},${bl | 0})`;
        ctx.fill();
        if (!back && ti < 0.3) {
          ctx.strokeStyle = `rgba(255,${(120 + LT[i] * 80) | 0},70,${(0.12 + LT[i] * 0.22) * (1 - ti / 0.3)})`;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      drawName(tA);
    };

    const drawName = (tA) => {
      if (tA <= 0 || !textFs) return;
      ctx.globalAlpha = tA;
      ctx.font = `800 ${textFs}px ${textFam}`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = "#f4f4f5";
      ctx.fillText(NAME, w / 2, nameY);
      ctx.globalAlpha = 1;
    };

    let drawnE = -1, drawnAng = -1, lastE = -1;
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) {
        const target = pinRef.current ? 1 : 0;
        e += (target - e) * (1 - Math.exp(-dt * 3.2));
        if (Math.abs(target - e) < 0.0005) e = target;
        if (e !== lastE) {
          lastE = e;
          wrap.style.setProperty("--e", e.toFixed(3));
        }
        if (!reduce) ang += dt * 0.25 * (1 - sstep((e - 0.3) / 0.7));
        ang -= 6.283185 * Math.round(ang / 6.283185);
        // mouse parallax only while the ball is still closed; once open the canvas is static
        const live = e < 0.4;
        if (live) {
          tx += (mx - tx) * (1 - Math.exp(-dt * 4));
          ty += (my - ty) * (1 - Math.exp(-dt * 4));
        }
        if (e !== drawnE || ang !== drawnAng || (live && Math.abs(tx - mx) > 0.001)) {
          draw(e);
          drawnE = e; drawnAng = ang;
        }
      }
      raf = requestAnimationFrame(frame);
    };

    const move = (ev) => {
      const r = canvas.getBoundingClientRect();
      mx = ((ev.clientX - r.left) / r.width - 0.5) * 2;
      my = ((ev.clientY - r.top) / r.height - 0.5) * 0.5;
    };
    size();
    draw(0);
    raf = requestAnimationFrame(frame);
    // re-sample once the webfont is ready so letters use real Inter
    document.fonts?.ready.then(() => { makeTargets(); drawnE = -1; });
    const ro = new ResizeObserver(() => { size(); drawnE = -1; });
    ro.observe(canvas);
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  const toggle = () => {
    pinRef.current = !pinRef.current;
    setClicked(pinRef.current);
    if (!pinRef.current) setOpen(false);
  };

  return (
    <div ref={wrapRef} className="sphere-wrap">
      <canvas
        ref={ref}
        className="sphere"
        onClick={toggle}
        role="button"
        tabIndex={0}
        aria-label="Break the sphere apart to reveal my name and skills"
        onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), toggle())}
      />
      <p className="sphere-role">Frontend Engineer · React / Next.js</p>
      {!clicked && <span className="sphere-hint">Click to view</span>}
      <div className="chips" aria-hidden={!open}>
        {SKILLS.map((name, i) => (
          <span key={name} className="skill-chip" style={{ "--i": i }}>
            <span className="ico"><TechIcon name={name} /></span>
            <em>{LABEL[name] || name}</em>
          </span>
        ))}
      </div>
    </div>
  );
}
