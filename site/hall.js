// The Great Hall: a round room under a ribbed glass dome, with four doors.
import * as T from "three";
import { stone, glow, STONE, add, box, poly, extrude, instances, shaft, lathe, canvasTex, carved } from "./parts.js";
const R = 10, TAU = Math.PI * 2, WALL = 7.5, BASE = 9.7, DH = 8.2, N = 24, PHI = (80 * Math.PI) / 180;
const ringAt = (deg, r) => { const a = (deg * Math.PI) / 180; return [Math.sin(a) * r, -Math.cos(a) * r, -a]; }; // x, z, turn to face the middle

// ---- dome outlines, shared by the painted glass and the stone ribs
const petal = (v0, v1, w, p) => { const L = [], n = 30; for (let i = 0; i <= n; i++) { const s = i / n; L.push([0.5 + w * Math.sin(Math.PI * s) ** p, v0 + (v1 - v0) * s]); } for (let i = n - 1; i > 0; i--) { const s = i / n; L.push([0.5 - w * Math.sin(Math.PI * s) ** p, v0 + (v1 - v0) * s]); } return L; };
const star = (u, v, a, b) => [...Array(40)].map((_, i) => { const t = (i / 40) * TAU, c = Math.cos(t), s = Math.sin(t); return [u + a * Math.sign(c) * Math.abs(c) ** 2.1, v + b * Math.sign(s) * Math.abs(s) ** 2.1]; });
const LOW = petal(0.035, 0.6, 0.43, 0.42), HIGH = petal(0.63, 0.965, 0.4, 0.4), STARS = [star(0, 0.615, 0.4, 0.075), star(0, 0.045, 0.36, 0.06)];
const onDome = (u, v, r = R) => { const a = u * (TAU / N), f = v * PHI; return new T.Vector3(-Math.cos(a) * r * Math.cos(f), BASE + (DH * r * Math.sin(f)) / R, Math.sin(a) * r * Math.cos(f)); };

const flower = (g, x, y, r, c, mid, n = 5, sx = 1) => { g.save(); g.translate(x, y); g.scale(sx, 1); g.fillStyle = c; for (let i = 0; i < n; i++) { const a = (i / n) * TAU - Math.PI / 2; g.beginPath(); g.ellipse(Math.cos(a) * r * 0.6, Math.sin(a) * r * 0.6, r * 0.5, r * 0.34, a, 0, TAU); g.fill(); } g.fillStyle = mid; g.beginPath(); g.arc(0, 0, r * 0.22, 0, TAU); g.fill(); g.restore(); };

function glassTex(lit) {
  return canvasTex(512, 2048, (g, W, H) => {
    const path = (L) => { g.beginPath(); L.forEach(([u, v], i) => g[i ? "lineTo" : "moveTo"](u * W, (1 - v) * H)); g.closePath(); };
    g.fillStyle = lit ? "#000" : STONE; g.fillRect(0, 0, W, H);
    const pane = (L, v0, v1, top, bottom, vine) => {
      g.save(); path(L); g.clip(); const y0 = (1 - v1) * H, y1 = (1 - v0) * H, gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, top); gr.addColorStop(1, bottom); g.fillStyle = gr; g.fillRect(0, y0, W, y1 - y0);
      let k = 7; const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647; // little mosaic tiles
      for (let y = y0; y < y1; y += 13) for (let x = 0; x < W; x += 24) { g.fillStyle = `rgba(${rnd() < 0.5 ? "255,255,255" : "110,130,170"},${rnd() * 0.17})`; g.fillRect(x + 1, y + 1, 22, 11); }
      if (vine) {
        g.fillStyle = "#e6c987"; for (let y = y0 + 60; y < y1; y += 62) for (let x = 40; x < W; x += 72) { g.beginPath(); g.arc(x + (Math.round(y / 62) % 2) * 36, y, 5, 0, TAU); g.fill(); }
        [[y1, -1], [y0, 1]].forEach(([y, d]) => { g.strokeStyle = "#d9b46a"; g.lineWidth = 8; [-1, 1].forEach((m) => { g.beginPath(); g.moveTo(256, y); g.bezierCurveTo(256 + m * 190, y + d * 60, 256 + m * 190, y + d * 200, 256 + m * 60, y + d * 220); g.bezierCurveTo(256, y + d * 225, 256 + m * 20, y + d * 130, 256 + m * 90, y + d * 150); g.stroke(); flower(g, 256 + m * 118, y + d * 92, 46, "#f3cfc0", "#d9a655", 6); }); flower(g, 256, y + d * 262, 56, "#f4dba2", "#cf9350", 6); });
      } else { g.strokeStyle = "#d8bd7c"; g.lineWidth = 4; for (let x = 64; x < W; x += 64) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); } }
      g.restore();
    };
    pane(LOW, 0.035, 0.6, "#9db8de", "#d6e2f2", true); pane(HIGH, 0.63, 0.965, "#dcd9ec", "#b3c4e4", false);
    STARS.forEach((S) => [0, 1].forEach((o) => { const L = S.map(([u, v]) => [u + o, v]), cy = (1 - S[0][1]) * H; g.save(); path(L); g.clip(); g.fillStyle = "#cdb9dd"; g.fillRect(0, cy - 200, W, 400); flower(g, o * W, cy, 78, "#a9d3bf", "#f1dc9c", 4); g.restore(); }));
  });
}
const relief = (w, h, rx, cell) => { // carved lattice with a flower in each diamond
  const draw = (hi, lo) => (g, W, H) => { g.fillStyle = lo; g.fillRect(0, 0, W, H); const s = W / cell; for (let j = -1; j * s < H + s; j++) for (let i = -1; i <= cell; i++) [[0, 0], [0.5, 0.5]].forEach(([a, b]) => flower(g, (i + a) * s, (j + b) * s, s * 0.27, hi, lo, 5)); g.strokeStyle = hi; g.lineWidth = s * 0.07; for (let k = -cell * 8; k < cell * 8; k++) { g.beginPath(); g.moveTo((k + 0.5) * s, 0); g.lineTo((k + 0.5) * s + H, H); g.moveTo((k + 0.5) * s, 0); g.lineTo((k + 0.5) * s - H, H); g.stroke(); } };
  const map = canvasTex(w, h, draw("#f6ebc8", "#dac792")), bump = canvasTex(w, h, draw("#fff", "#000"), false);
  [map, bump].forEach((t) => { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...rx); });
  return new T.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 3, roughness: 0.85, side: T.DoubleSide });
};

// ---- the doors. Each faces +z, with its foot at 0. Returns the parts that swing.
export const metal = (c, r = 0.42, m = 0.55) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
export const matte = (c, r = 0.8) => new T.MeshStandardMaterial({ color: c, roughness: r });
export const hinge = (p, x, z, dir) => { const g = new T.Group(); g.position.set(x, 0, z); g.userData.dir = dir; p.add(g); return g; };
export const behind = (p, shape) => { const m = extrude(p, shape, 0.01, glow, 0.06); m.castShadow = false; };

export const styles = {
  greek(p, text = ["THE ANCIENT", "HALLS"], ink) {
    const bronze = metal("#8d7346"), dark = metal("#6d5733"), h = 4.5, W = (y) => 1.2 - 0.03 * y;
    const open = () => poly([[-W(0), 0], [W(0), 0], [W(h), h], [-W(h), h]]); behind(p, open());
    const f = poly([[-1.72, 0], [1.72, 0], [1.56, h + 0.42], [-1.56, h + 0.42]]); f.holes.push(open()); extrude(p, f, 0.5, stone, 0, 0.03);
    box(p, 3.6, 0.14, 0.68, 0, h + 0.52, 0.3); box(p, 3.9, 0.95, 0.5, 0, h + 1.06, 0.25); box(p, 4.2, 0.16, 0.78, 0, h + 1.6, 0.34);
    const tri = poly([[-2.1, h + 1.68], [2.1, h + 1.68], [0, h + 2.62]]); tri.holes.push(poly([[-1.5, h + 1.8], [1.5, h + 1.8], [0, h + 2.45]])); extrude(p, tri, 0.68, stone, 0); extrude(p, poly([[-2, h + 1.68], [2, h + 1.68], [0, h + 2.58]]), 0.35, stone, 0);
    carved(p, text, 3.5, 0.92, 0, h + 1.06, 0.515, ink);
    return [-1, 1].map((k) => { const g = hinge(p, k * W(0), 0.24, k), x = (v) => v - k * W(0); extrude(g, poly([[x(k * 0.01), 0.02], [x(k * W(0)), 0.02], [x(k * W(h)), h], [x(k * 0.01), h]]), 0.1, bronze);
      [[0.25, 1.75], [2.15, 4.15]].forEach(([a, b]) => { const s = poly([[x(k * 0.16), a], [x(k * 0.98), a], [x(k * 0.96), b], [x(k * 0.16), b]]); s.holes.push(poly([[x(k * 0.26), a + 0.1], [x(k * 0.88), a + 0.1], [x(k * 0.86), b - 0.1], [x(k * 0.26), b - 0.1]])); extrude(g, s, 0.05, dark, 0.1); });
      [0.12, 1.95, 4.32].forEach((y) => [0.2, 0.42, 0.64, 0.86].forEach((q) => add(g, new T.SphereGeometry(0.045, 12, 8), dark, x(k * q), y, 0.11))); const r = add(g, new T.TorusGeometry(0.1, 0.018, 8, 24), dark, x(k * 0.14), 2.0, 0.15); r.castShadow = false; return g; });
  },
  renaissance(p, text = ["THE REBIRTH", "GALLERIES"], ink) {
    const gold = metal("#c99a3c", 0.36, 0.6), deep = metal("#a87a2a", 0.45, 0.6), h = 3.5, w = 1.2;
    const arch = (r, base = 0) => { const s = new T.Shape(); s.moveTo(-r, base); s.lineTo(r, base); s.lineTo(r, h); s.absarc(0, h, r, 0, Math.PI, false); s.closePath(); return s; }; behind(p, arch(w));
    const f = poly([[-1.95, 0], [1.95, 0], [1.95, h + 1.62], [-1.95, h + 1.62]]); f.holes.push(arch(w)); extrude(p, f, 0.42, stone);
    const ring = arch(w + 0.26); ring.holes.push(arch(w)); extrude(p, ring, 0.12, stone, 0.42);
    [-1, 1].forEach((k) => { box(p, 0.34, h + 1.3, 0.2, k * 1.72, (h + 1.3) / 2, 0.5); box(p, 0.46, 0.14, 0.3, k * 1.72, h + 1.22, 0.52); box(p, 0.46, 0.3, 0.3, k * 1.72, 0.15, 0.52); const d = add(p, new T.TorusGeometry(0.17, 0.035, 10, 28), stone, k * 1.28, h + 1.18, 0.43); d.castShadow = false; });
    extrude(p, poly([[-0.14, h + 1.1], [0.14, h + 1.1], [0.2, h + 1.6], [-0.2, h + 1.6]]), 0.62, stone);
    box(p, 4.1, 0.14, 0.72, 0, h + 1.68, 0.34); box(p, 3.9, 0.98, 0.46, 0, h + 2.24, 0.23); box(p, 4.2, 0.18, 0.78, 0, h + 2.82, 0.36);
    carved(p, text, 3.5, 0.92, 0, h + 2.23, 0.475, ink);
    const lun = new T.Shape(); lun.absarc(0, h, w, 0, Math.PI, false); lun.closePath(); extrude(p, lun, 0.1, deep, 0.2); for (let i = 1; i < 8; i++) { const a = (i / 8) * Math.PI, m = box(p, 0.07, 0.72, 0.06, Math.cos(a) * 0.72, h + Math.sin(a) * 0.72, 0.33, gold); m.rotation.z = a - Math.PI / 2; } add(p, new T.SphereGeometry(0.26, 24, 12, 0, TAU, 0, Math.PI / 2), gold, 0, h + 0.02, 0.28); box(p, 2.4, 0.12, 0.24, 0, h, 0.28, gold);
    return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.2, k), c = -k * 0.6; box(g, 1.18, h, 0.1, c, h / 2, 0.05, deep);
      for (let i = 0; i < 5; i++) { const y = 0.38 + i * 0.67, s = poly([[-0.47, -0.3], [0.47, -0.3], [0.47, 0.3], [-0.47, 0.3]]); s.holes.push(poly([[-0.38, -0.21], [0.38, -0.21], [0.38, 0.21], [-0.38, 0.21]])); const m = extrude(g, s, 0.05, gold, 0.1, 0.012); m.position.x = c; m.position.y = y; const q = add(g, new T.OctahedronGeometry(0.17), gold, c, y, 0.1); q.scale.set(1.5, 0.85, 0.35); } return g; });
  },
  romantic(p, text = ["THE REVOLUTION", "ROOMS"], ink) {
    const oak = matte("#6b4a2c"), plank = matte("#5a3d24"), iron = metal("#2d2b2a", 0.6, 0.4), h = 2.4, w = 1.2;
    const gothic = (r, y0 = 0, half = 0) => { const s = new T.Shape(), c = r * 2, pts = []; const top = (k) => { for (let i = 0; i <= 18; i++) { const a = (i / 18) * (Math.PI / 3); pts.push([k * (Math.cos(a) * c - r), h + Math.sin(a) * c]); } }; // two arcs meeting in a point
      if (half) { pts.push([0, y0], [half * r, y0]); top(half); } else { pts.push([-r, y0], [r, y0]); top(1); const L = []; for (let i = 17; i >= 0; i--) { const a = (i / 18) * (Math.PI / 3); L.push([-(Math.cos(a) * c - r), h + Math.sin(a) * c]); } pts.push(...L); } pts.forEach(([x, y], i) => s[i ? "lineTo" : "moveTo"](x, y)); s.closePath(); return s; };
    behind(p, gothic(w)); [[0.54, 0.2, 0.38], [0.38, 0.34, 0.2], [0.2, 0.48, 0]].forEach(([o, d, i]) => { const f = gothic(w + o); f.holes.push(gothic(w + i)); extrude(p, f, 0.72 - d, stone, 0, 0.02); });
    [-1, 1].forEach((k) => { instances(p, new T.CylinderGeometry(0.085, 0.085, h, 14), [[k * 1.42, h / 2, 0.5], [k * 1.62, h / 2, 0.4]]); instances(p, lathe([[0.09, 0], [0.17, 0.18], [0.17, 0.25], [0, 0.25]], 16), [[k * 1.42, h - 0.08, 0.5], [k * 1.62, h - 0.08, 0.4]]);
      box(p, 0.36, 5.7, 0.42, k * 2.02, 2.85, 0.2); add(p, new T.ConeGeometry(0.27, 1.25, 4), stone, k * 2.02, 6.3, 0.2).rotation.y = Math.PI / 4; });
    box(p, 3.75, 1, 0.34, 0, 5.92, 0.17); box(p, 3.75, 0.12, 0.5, 0, 6.46, 0.22); box(p, 3.75, 0.1, 0.46, 0, 5.4, 0.2);
    carved(p, text, 3.5, 0.9, 0, 5.92, 0.355, ink);
    for (let i = 0; i < 9; i++) { const c = add(p, new T.ConeGeometry(0.11, i === 4 ? 0.7 : 0.36, 4), stone, -1.6 + i * 0.4, 6.5 + (i === 4 ? 0.35 : 0.18), 0.22); c.rotation.y = Math.PI / 4; }
    return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.14, k), q = new T.Group(); q.position.x = -k * w; g.add(q); extrude(q, gothic(w, 0.02, k), 0.1, oak);
      [0.3, 0.6, 0.9].forEach((x) => box(q, 0.025, h + [1.7, 1.35, 0.85][Math.round(x / 0.3) - 1], 0.02, k * x, (h + [1.7, 1.35, 0.85][Math.round(x / 0.3) - 1]) / 2, 0.105, plank));
      [0.5, 1.55, 2.6].forEach((y) => { box(q, 0.98, 0.1, 0.03, k * 0.66, y, 0.115, iron); add(q, new T.ConeGeometry(0.11, 0.2, 4), iron, k * 0.12, y, 0.115).rotation.z = (k * Math.PI) / 2; [0.35, 0.65, 0.95].forEach((x) => add(q, new T.SphereGeometry(0.035, 10, 6), iron, k * x, y, 0.135)); });
      add(q, new T.TorusGeometry(0.1, 0.02, 8, 24), iron, k * 0.16, 2.2, 0.15); return g; });
  },
  modernist(p, text = ["THE MODERN", "WING"], ink = "#4a4232") {
    const white = matte("#efe3c3", 0.8), steel = metal("#26282b", 0.38, 0.5), bar = metal("#b9bcc0", 0.25, 0.8), h = 4.7, x0 = -1.3, x1 = 0.9;
    behind(p, poly([[x0, 0], [x1, 0], [x1, h], [x0, h]]));
    box(p, 0.5, h, 0.5, x0 - 0.25, h / 2, 0.25, white); box(p, 1.15, h, 0.8, x1 + 0.575, h / 2, 0.4, white); box(p, 4.5, 1.35, 1.0, 0, h + 0.675, 0.5, white);
    carved(p, text, 3.5, 0.98, 0, h + 0.675, 1.015, ink, "#fff6d2");
    const g = hinge(p, x0, 0.2, -1); box(g, x1 - x0, h, 0.1, (x1 - x0) / 2, h / 2, 0.05, steel); box(g, 0.05, 2.6, 0.07, x1 - x0 - 0.22, 2.2, 0.16, bar); return [g];
  },
};
export const WINGS = [["The Ancient Halls", "greek"], ["The Rebirth Galleries", "renaissance"], ["The Revolution Rooms", "romantic"], ["The Modern Wing", "modernist"]];

export function hall() {
  const s = new T.Scene(); s.background = new T.Color("#fffdf6");
  // floor
  const ft = canvasTex(2048, 2048, (g, W) => { g.fillStyle = "#f3e7c2"; g.fillRect(0, 0, W, W); g.translate(W / 2, W / 2); const r1 = (r, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); };
    g.strokeStyle = "#d9c48a"; g.lineWidth = 3; for (let i = 0; i < 48; i++) { g.save(); g.rotate((i / 48) * TAU); g.beginPath(); g.moveTo(i % 2 ? 560 : 300, 0); g.lineTo(1000, 0); g.stroke(); g.restore(); } [300, 420, 560, 720, 880].forEach((r) => r1(r, "#d9c48a", 3));
    r1(490, "#e2cd92", 120); for (let i = 0; i < 32; i++) { const a = (i / 32) * TAU; flower(g, Math.cos(a) * 490, Math.sin(a) * 490, 40, "#f6ebc8", "#d9c48a", 4); } for (let i = 0; i < 16; i++) { g.save(); g.rotate((i / 16) * TAU); g.fillStyle = i % 2 ? "#e2cd92" : "#ead9a6"; g.beginPath(); g.ellipse(150, 0, 140, 26, 0, 0, TAU); g.fill(); g.restore(); } r1(298, "#cdb571", 8); });
  const floor = add(s, new T.CircleGeometry(R + 0.2, 96), new T.MeshStandardMaterial({ map: ft, roughness: 0.6 })); floor.rotation.x = -Math.PI / 2;
  // wall and mouldings
  const wall = add(s, new T.CylinderGeometry(R, R, WALL, 128, 1, true), stone, 0, WALL / 2); wall.castShadow = false;
  const band = (pts) => { const m = add(s, lathe(pts, 160)); m.castShadow = false; return m; };
  band([[R, 0.75], [9.86, 0.7], [9.8, 0.6], [9.8, 0.16], [9.7, 0.1], [9.7, 0]]);
  band([[R, 7.05], [9.75, 7.1], [9.75, 7.32], [9.62, 7.36], [9.62, 7.6], [9.36, 7.68], [9.22, 7.86], [9.22, 7.98], [9.95, 8.02]]);
  instances(s, new T.BoxGeometry(0.12, 0.16, 0.16), [...Array(220)].map((_, i) => { const [x, z, r] = ringAt((i / 220) * 360, 9.52); return [x, 7.5, z, r]; })).castShadow = false;
  const lat = relief(1024, 512, [20, 1], 8); const drum = add(s, new T.CylinderGeometry(9.95, 9.95, 1.35, 160, 1, true), lat, 0, 8.67); drum.castShadow = false;
  band([[9.95, 9.3], [9.55, 9.36], [9.4, 9.5], [9.4, 9.72], [9.6, 9.8], [9.95, 9.84]]);
  instances(s, new T.SphereGeometry(0.13, 16, 12), [...Array(48)].map((_, i) => { const [x, z] = ringAt(i * 7.5, 9.4); return [x, 9.6, z]; })).castShadow = false;
  // columns and the carved arches between them
  const cols = [0, 90, 180, 270].flatMap((d) => [17, 36, 54, 73].map((o) => ringAt(d + o, 9.62)));
  instances(s, shaft(5.7, 0.27, 0.22, 16), cols.map(([x, z, r]) => [x, 0.75, z, r])); instances(s, lathe([[0.4, 0], [0.42, 0.1], [0.32, 0.16], [0.37, 0.24], [0.28, 0.3]], 32), cols.map(([x, z]) => [x, 0.5, z])); instances(s, new T.BoxGeometry(0.84, 0.5, 0.7), cols.map(([x, z, r]) => [x, 0.25, z, r]));
  instances(s, lathe([[0.22, 0], [0.27, 0.04], [0.23, 0.1], [0.27, 0.3], [0.42, 0.52], [0, 0.52]], 32), cols.map(([x, z]) => [x, 6.42, z])); instances(s, new T.BoxGeometry(0.84, 0.14, 0.8), cols.map(([x, z, r]) => [x, 7, z, r]));
  const arch = (r, y0) => { const q = new T.Shape(); q.moveTo(-r, y0); q.lineTo(r, y0); q.lineTo(r, 4.9); q.absarc(0, 4.9, r, 0, Math.PI, false); q.closePath(); return q; }; const pan = relief(512, 512, [0.42, 0.42], 4);
  [26.5, 45, 63.5].forEach((o) => [0, 90, 180, 270].forEach((d) => { const [x, z, r] = ringAt(d + o, 9.9), g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = r; s.add(g); const f = arch(1.16, 1.1); f.holes.push(arch(0.96, 1.3)); extrude(g, f, 0.16, stone, 0, 0.02); extrude(g, arch(0.98, 1.28), 0.02, pan, 0.02); }));
  // dome: painted glass, then real ribs on top of it
  const map = glassTex(false), lit = glassTex(true); [map, lit].forEach((t) => { t.wrapS = T.RepeatWrapping; t.repeat.x = N; });
  const dome = add(s, new T.SphereGeometry(R, 192, 48, 0, TAU, Math.PI / 2 - PHI, PHI), new T.MeshStandardMaterial({ map, emissiveMap: lit, emissive: 0xffffff, emissiveIntensity: 0.3, roughness: 0.6, side: T.BackSide }), 0, BASE); dome.scale.y = DH / R; dome.castShadow = false;
  const tube = (L, r) => new T.TubeGeometry(new T.CatmullRomCurve3(L.map(([u, v]) => onDome(u, v, 9.95)), true), 110, r, 7, true), turns = [...Array(N)].map((_, i) => [0, 0, 0, (i / N) * TAU]);
  [[LOW, 0.075], [HIGH, 0.05], [STARS[0], 0.04], [STARS[1], 0.04]].forEach(([L, r]) => (instances(s, tube(L, r), turns).castShadow = false));
  const r0 = R * Math.cos(PHI), y0 = BASE + DH * Math.sin(PHI); // the round opening at the top
  band([[r0 + 0.35, y0 - 0.16], [r0 + 0.12, y0 - 0.3], [r0 - 0.1, y0 - 0.16], [r0 - 0.12, y0 + 0.5]]); instances(s, new T.SphereGeometry(0.1, 12, 8), [...Array(36)].map((_, i) => { const [x, z] = ringAt(i * 10, r0 + 0.28); return [x, y0 - 0.24, z]; })).castShadow = false;
  const top = canvasTex(1024, 1024, (g, W) => { g.fillStyle = "#e9eef7"; g.fillRect(0, 0, W, W); g.translate(W / 2, W / 2); for (let i = 0; i < 16; i++) { g.save(); g.rotate((i / 16) * TAU); g.fillStyle = i % 2 ? "#d3def0" : "#e3daea"; g.beginPath(); g.ellipse(300, 0, 190, 50, 0, 0, TAU); g.fill(); g.strokeStyle = "#d9bf7e"; g.lineWidth = 8; g.stroke(); g.restore(); } flower(g, 0, 0, 170, "#f4dba2", "#e2b765", 8); });
  const cap = add(s, new T.CircleGeometry(r0, 64), new T.MeshBasicMaterial({ map: top, side: T.DoubleSide }), 0, y0 + 0.45); cap.rotation.x = Math.PI / 2; cap.castShadow = false;
  // doors
  const doors = WINGS.map(([name, style], i) => { const deg = i * 90, [x, z, r] = ringAt(deg, 9.82), g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = r; s.add(g); const leaves = styles[style](g); g.traverse((o) => (o.userData.door = i)); return { name, deg, leaves, group: g }; });
  // light
  s.add(new T.HemisphereLight(0xfffdf8, 0xe3d2a2, 1.75));
  const sun = new T.DirectionalLight(0xfff0cf, 1.35); sun.position.set(5, 17, 6); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 40 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5; s.add(sun);
  const mid = new T.PointLight(0xfff4dc, 45, 0, 1.6); mid.position.set(0, 6.5, 0); s.add(mid);
  return { scene: s, doors };
}
