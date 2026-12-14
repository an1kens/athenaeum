// Doors for the in-between rooms, each in the style of its own era. Each faces +z with its foot at 0 and returns the parts that swing.
import * as T from "three";
import { stone, add, box, poly, extrude, instances, lathe, carved } from "./parts.js";
import { metal, matte, hinge, behind } from "./hall.js?v=7";
const TAU = Math.PI * 2;
// ---- two more doors, each in the style of its own era
export const egyptian = (p, text, ink) => {
  const wood = matte("#5a3a22"), band = metal("#a5813f", 0.45, 0.5), h = 4.1, w = 1.15; behind(p, poly([[-w, 0], [w, 0], [w, h], [-w, h]]));
  const out = (y) => 2.15 - y * 0.075, H = 5.5; // walls that lean inwards, like a temple gateway
  const f = poly([[-out(0), 0], [out(0), 0], [out(H), H], [-out(H), H]]); f.holes.push(poly([[-w, 0], [w, 0], [w, h], [-w, h]])); extrude(p, f, 0.5, stone, 0, 0.02);
  [-1, 1].forEach((k) => { const r = add(p, new T.CylinderGeometry(0.08, 0.08, H, 14), stone, (k * (out(0) + out(H))) / 2, H / 2, 0.5); r.rotation.z = k * Math.atan(0.075); });
  add(p, new T.CylinderGeometry(0.08, 0.08, out(H) * 2, 14), stone, 0, H, 0.5).rotation.z = Math.PI / 2;
  const cav = new T.Shape(); cav.moveTo(0, 0); cav.lineTo(0.52, 0); cav.quadraticCurveTo(0.54, 0.5, 0.86, 0.66); cav.lineTo(0.86, 0.8); cav.lineTo(0, 0.8); cav.closePath(); // the curved cornice
  const c = add(p, new T.ExtrudeGeometry(cav, { depth: out(H) * 2 + 0.2, bevelEnabled: false, curveSegments: 16 }), stone, out(H) + 0.1, H + 0.06, 0); c.rotation.y = -Math.PI / 2;
  instances(p, new T.BoxGeometry(0.05, 0.5, 0.05), [...Array(17)].map((_, i) => [-1.68 + i * 0.21, H + 0.36, 0.56]));
  carved(p, text, 3.1, 0.82, 0, 4.98, 0.53, ink);
  const disc = add(p, new T.SphereGeometry(0.15, 20, 12), band, 0, 4.36, 0.5); disc.scale.z = 0.4;
  [-1, 1].forEach((k) => [0, 1, 2].forEach((i) => { const m = extrude(p, poly([[k * 0.16, 4.42 - i * 0.07], [k * (1.02 - i * 0.2), 4.44 - i * 0.08], [k * (0.96 - i * 0.2), 4.37 - i * 0.08], [k * 0.16, 4.36 - i * 0.07]]), 0.05, band, 0.5); m.castShadow = false; }));
  return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.22, k), x = -k * 0.57; box(g, 1.13, h, 0.1, x, h / 2, 0.05, wood); [0.35, 1.45, 2.65, 3.75].forEach((y) => box(g, 1.13, 0.14, 0.04, x, y, 0.115, band)); [-0.28, 0, 0.28].forEach((d) => box(g, 0.02, h, 0.01, x + d, h / 2, 0.105, matte("#3d2716"))); add(g, new T.SphereGeometry(0.06, 12, 8), band, -k * 0.98, 2, 0.14); return g; });
};
export const romanesque = (p, text, ink) => {
  const oak = matte("#4f3824"), iron = metal("#26241f", 0.6, 0.4), h = 2.9, w = 1.1;
  const arch = (r) => { const s = new T.Shape(); s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h); s.absarc(0, h, r, 0, Math.PI, false); s.closePath(); return s; }; behind(p, arch(w));
  const f = poly([[-2.1, 0], [2.1, 0], [2.1, 5.15], [-2.1, 5.15]]); f.holes.push(arch(w)); extrude(p, f, 0.2, stone);
  [[0.75, 0.5, 0.2], [0.5, 0.25, 0.1]].forEach(([o, i, d]) => { const s = arch(w + o); s.holes.push(arch(w + i)); extrude(p, s, 0.2 + d, stone, 0.15, 0.015); }); // arches stepped one inside the other
  const tooth = new T.ConeGeometry(0.1, 0.2, 4); for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI, m = add(p, tooth, stone, Math.cos(a) * (w + 0.375), h + Math.sin(a) * (w + 0.375), 0.46); m.rotation.z = a - Math.PI / 2; m.castShadow = false; }
  [-1, 1].forEach((k) => [[w + 0.14, 0.34], [w + 0.88, 0.42]].forEach(([x, z]) => { add(p, new T.CylinderGeometry(0.1, 0.1, h - 0.5, 18), stone, k * x, (h - 0.5) / 2 + 0.2, z); add(p, lathe([[0.18, 0], [0.18, 0.1], [0.12, 0.2]], 20), stone, k * x, 0, z); add(p, lathe([[0.1, 0], [0.13, 0.05], [0.2, 0.28], [0, 0.28]], 20), stone, k * x, h - 0.32, z); box(p, 0.42, 0.1, 0.4, k * x, h + 0.01, z); }));
  box(p, 4.4, 0.14, 0.5, 0, 5.2, 0.25); box(p, 4.1, 0.72, 0.34, 0, 5.62, 0.17); box(p, 4.4, 0.14, 0.5, 0, 6.02, 0.25); instances(p, new T.BoxGeometry(0.16, 0.16, 0.3), [...Array(9)].map((_, i) => [-1.92 + i * 0.48, 5.06, 0.25]));
  carved(p, text, 3.7, 0.66, 0, 5.6, 0.36, ink);
  const half = (k) => { const s = new T.Shape(); s.moveTo(0, 0.02); s.lineTo(k * w, 0.02); s.lineTo(k * w, h); s.absarc(0, h, w, k > 0 ? 0 : Math.PI, Math.PI / 2, k < 0); s.closePath(); return s; };
  return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.04, k), q = new T.Group(); q.position.x = -k * w; g.add(q); extrude(q, half(k), 0.08, oak); [0.28, 0.55, 0.82].forEach((x) => box(q, 0.02, h, 0.01, k * x, h / 2, 0.085, iron)); [0.55, 1.6, 2.7].forEach((y) => { box(q, 0.94, 0.09, 0.03, k * 0.6, y, 0.1, iron); [1, -1].forEach((d) => { const c = add(q, new T.TorusGeometry(0.14, 0.02, 8, 20, Math.PI * 1.3), iron, k * 0.24, y + d * 0.16, 0.1); c.rotation.z = d > 0 ? -0.6 : 2.4; }); }); add(q, new T.TorusGeometry(0.09, 0.018, 8, 24), iron, k * 0.16, 2.15, 0.13); return g; });
};


const frame = (w, h, t) => { const s = poly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]); s.holes.push(poly([[-w / 2 + t, -h / 2 + t], [w / 2 - t, -h / 2 + t], [w / 2 - t, h / 2 - t], [-w / 2 + t, h / 2 - t]])); return s; };
const put = (p, shape, d, mat, x, y, z) => { const m = extrude(p, shape, d, mat, z, 0.008); m.position.x = x; m.position.y = y; return m; };
const tube = (p, pts, r, mat, closed = false) => add(p, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([x, y, z = 0]) => new T.Vector3(x, y, z)), closed), pts.length * 10, r, 8, closed), mat);
const round = (r, h) => { const s = new T.Shape(); s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h); s.absarc(0, h, r, 0, Math.PI, false); s.closePath(); return s; };
const halfRound = (k, w, h) => { const s = new T.Shape(); s.moveTo(0, 0.02); s.lineTo(k * w, 0.02); s.lineTo(k * w, h); s.absarc(0, h, w, k > 0 ? 0 : Math.PI, Math.PI / 2, k < 0); s.closePath(); return s; };
const glass = () => new T.MeshStandardMaterial({ color: "#dbe7e6", emissive: "#cfdedd", emissiveIntensity: 0.35, roughness: 0.25, transparent: true, opacity: 0.78, side: T.DoubleSide });

// Baroque: twisted columns and a broken, curling pediment
export const baroque = (p, text, ink) => {
  const gold = metal("#c0913a", 0.36, 0.6), wood = matte("#4a2a1c"), h = 2.85, w = 1.1; behind(p, round(w, h));
  const f = poly([[-1.5, 0], [1.5, 0], [1.5, 4.25], [-1.5, 4.25]]); f.holes.push(round(w, h)); extrude(p, f, 0.3, stone); const ring = round(w + 0.16, h); ring.holes.push(round(w, h)); extrude(p, ring, 0.08, gold, 0.3, 0.02);
  [-1, 1].forEach((k) => { box(p, 0.66, 0.7, 0.66, k * 1.8, 0.35, 0.36); box(p, 0.74, 0.1, 0.74, k * 1.8, 0.74, 0.36); box(p, 0.5, 4.25, 0.2, k * 1.8, 2.12, 0.1);
    tube(p, [...Array(45)].map((_, i) => { const t = i / 44, a = k * t * TAU * 4; return [k * 1.8 + Math.cos(a) * 0.065, 0.85 + t * 2.95, 0.42 + Math.sin(a) * 0.065]; }), 0.155, stone);
    add(p, lathe([[0.17, 0], [0.2, 0.05], [0.17, 0.1], [0.3, 0.36], [0, 0.36]], 24), gold, k * 1.8, 3.72, 0.42); box(p, 0.7, 0.12, 0.7, k * 1.8, 4.14, 0.38); box(p, 0.8, 0.95, 0.75, k * 1.8, 4.68, 0.36); });
  box(p, 3.2, 0.95, 0.42, 0, 4.68, 0.2); box(p, 4.6, 0.14, 0.9, 0, 5.2, 0.42); carved(p, text, 2.7, 0.62, 0, 4.67, 0.425, ink);
  [-1, 1].forEach((k) => { const s = new T.Shape(); s.moveTo(k * 2.25, 0); s.lineTo(k * 0.75, 0); s.lineTo(k * 0.62, 0.72); s.quadraticCurveTo(k * 1.6, 0.72, k * 2.25, 0.16); s.closePath(); const m = extrude(p, s, 0.7, stone, 0.1, 0.02); m.position.y = 5.28; const c = add(p, new T.TorusGeometry(0.15, 0.06, 10, 24), gold, k * 0.64, 5.98, 0.8); c.castShadow = false; });
  const o = add(p, new T.SphereGeometry(0.34, 24, 16), stone, 0, 5.72, 0.4); o.scale.set(0.85, 1.15, 0.4); const r = add(p, new T.TorusGeometry(0.36, 0.055, 10, 32), gold, 0, 5.72, 0.46); r.scale.set(0.9, 1.2, 1); 
  return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.12, k), q = new T.Group(); q.position.x = -k * w; g.add(q); extrude(q, halfRound(k, w, h), 0.09, wood); [[0.62, 0.95], [1.72, 0.95], [2.72, 0.72]].forEach(([y, ph], i) => { put(q, frame(0.82, ph, 0.07), 0.05, gold, k * 0.56, y, 0.09); const d = add(q, new T.SphereGeometry(0.16, 16, 10), gold, k * 0.56, y, 0.1); d.scale.set(1, i === 2 ? 0.8 : 1.3, 0.35); }); add(q, new T.SphereGeometry(0.055, 12, 8), gold, k * 0.09, 1.75, 0.15); return g; });
};

// Rococo: pale panels, curved tops, gold scrolls and a shell
export const rococo = (p, text, ink) => {
  const gold = metal("#d0a655", 0.36, 0.55), cream = matte("#efe6d2"), green = matte("#bccbbd"), w = 1.15, h = 3.05, rise = 0.62;
  const line = (r, up) => { const s = new T.Shape(); s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h); s.bezierCurveTo(r, h + 0.42 + up, r * 0.5, h + 0.3 + up, 0, h + rise + up); s.bezierCurveTo(-r * 0.5, h + 0.3 + up, -r, h + 0.42 + up, -r, h); s.closePath(); return s; }; behind(p, line(w, 0));
  const f = poly([[-2.1, 0], [2.1, 0], [2.1, 5.5], [-2.1, 5.5]]); f.holes.push(line(w, 0)); extrude(p, f, 0.24, stone); const ring = line(w + 0.2, 0.18); ring.holes.push(line(w, 0)); extrude(p, ring, 0.1, cream, 0.24, 0.02); const thin = line(w + 0.25, 0.22); thin.holes.push(line(w + 0.18, 0.16)); extrude(p, thin, 0.13, gold, 0.24, 0.01);
  for (let i = -3; i <= 3; i++) { const a = i * 0.36, m = add(p, new T.SphereGeometry(0.1, 14, 10), cream, Math.sin(a) * 0.3, 3.98 + Math.cos(a) * 0.3, 0.42); m.scale.set(0.62, 2.1, 0.6); m.rotation.z = -a; } add(p, new T.SphereGeometry(0.12, 16, 12), gold, 0, 3.94, 0.5); // the shell
  const curl = (k, x, y, s) => tube(p, [...Array(26)].map((_, i) => { const t = i / 25, a = t * TAU * 1.5, r = 0.32 * s * (1 - t * 0.8); return [k * (x + Math.cos(a) * r), y + Math.sin(a) * r, 0.36]; }), 0.034, gold);
  [-1, 1].forEach((k) => { curl(k, 0.62, 4.12, 0.9); curl(k, 1.22, 3.98, 0.65); put(p, frame(0.42, 3.1, 0.035), 0.04, gold, k * 1.75, 1.9, 0.24); box(p, 0.5, 0.4, 0.36, k * 1.75, 0.2, 0.18); });
  carved(p, text, 3.3, 0.66, 0, 4.92, 0.26, ink); const c = new T.Shape(); c.moveTo(-2.3, 0); c.bezierCurveTo(-1.2, 0.02, -0.9, 0.42, 0, 0.42); c.bezierCurveTo(0.9, 0.42, 1.2, 0.02, 2.3, 0); c.lineTo(2.3, 0.2); c.bezierCurveTo(1.2, 0.22, 0.9, 0.62, 0, 0.62); c.bezierCurveTo(-0.9, 0.62, -1.2, 0.22, -2.3, 0.2); c.closePath(); extrude(p, c, 0.5, stone, 0, 0.02).position.y = 5.32;
  const half = (k) => { const s = new T.Shape(); s.moveTo(0, 0.02); s.lineTo(k * w, 0.02); s.lineTo(k * w, h); s.bezierCurveTo(k * w, h + 0.42, k * w * 0.5, h + 0.3, 0, h + rise); s.closePath(); return s; };
  return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.1, k), q = new T.Group(); q.position.x = -k * w; g.add(q); extrude(q, half(k), 0.08, green); [[0.6, 0.8], [2.05, 1.8]].forEach(([y, ph]) => { put(q, frame(0.8, ph, 0.035), 0.035, gold, k * 0.59, y, 0.08); put(q, frame(0.62, ph - 0.18, 0.015), 0.02, gold, k * 0.59, y, 0.08); }); const s = add(q, new T.SphereGeometry(0.1, 14, 10), gold, k * 0.59, 2.78, 0.1); s.scale.z = 0.4; add(q, new T.TorusGeometry(0.06, 0.016, 8, 20), gold, k * 0.1, 1.55, 0.12); return g; });
};

// Neoclassical: smooth columns with scrolled tops, and a low pediment with a wreath
export const neoclassical = (p, text, ink) => {
  const gold = metal("#b8924a", 0.38, 0.55), deep = matte("#33463f"), h = 3.55, w = 1.08, hole = () => poly([[-w, 0], [w, 0], [w, h], [-w, h]]); behind(p, hole());
  const f = poly([[-2.1, 0], [2.1, 0], [2.1, 4.1], [-2.1, 4.1]]); f.holes.push(hole()); extrude(p, f, 0.2, stone); const r = poly([[-w - 0.18, 0], [w + 0.18, 0], [w + 0.18, h + 0.18], [-w - 0.18, h + 0.18]]); r.holes.push(hole()); extrude(p, r, 0.1, stone, 0.2, 0.015);
  [-1, 1].forEach((k) => { const x = k * 1.72; box(p, 0.62, 0.16, 0.62, x, 0.08, 0.45); add(p, lathe([[0.28, 0], [0.29, 0.07], [0.23, 0.14]], 28), stone, x, 0.16, 0.45); add(p, new T.CylinderGeometry(0.18, 0.215, 3.4, 32), stone, x, 2, 0.45); box(p, 0.5, 0.12, 0.5, x, 4.02, 0.45); [-1, 1].forEach((d) => { const t = add(p, new T.CylinderGeometry(0.115, 0.115, 0.44, 20), stone, x + d * 0.24, 3.82, 0.45); t.rotation.x = Math.PI / 2; add(p, new T.TorusGeometry(0.07, 0.018, 8, 20), gold, x + d * 0.24, 3.82, 0.68); }); });
  box(p, 4.2, 0.8, 0.62, 0, 4.5, 0.34); box(p, 4.5, 0.12, 0.84, 0, 4.96, 0.4); carved(p, text, 3.7, 0.62, 0, 4.5, 0.655, ink);
  const t = poly([[-2.25, 5.02], [2.25, 5.02], [0, 5.92]]); t.holes.push(poly([[-1.62, 5.14], [1.62, 5.14], [0, 5.76]])); extrude(p, t, 0.8, stone); extrude(p, poly([[-2, 5.02], [2, 5.02], [0, 5.85]]), 0.5, stone); add(p, new T.TorusGeometry(0.16, 0.045, 10, 28), gold, 0, 5.38, 0.54);
  return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.08, k), x = -k * 0.53; box(g, 1.05, h, 0.09, x, h / 2, 0.045, deep); [[0.55, 0.8], [1.78, 1.35], [3, 0.8]].forEach(([y, ph], i) => { put(g, frame(0.78, ph, 0.05), 0.03, gold, x, y, 0.09); if (i === 1) { const m = add(g, new T.TorusGeometry(0.22, 0.03, 8, 28), gold, x, y, 0.11); m.castShadow = false; add(g, new T.SphereGeometry(0.06, 12, 8), gold, x, y, 0.11); } }); add(g, new T.SphereGeometry(0.05, 12, 8), gold, -k * 0.97, 1.75, 0.14); return g; });
};

// Paris iron and glass, like a 19th-century railway station
export const ironglass = (p, text) => {
  const iron = metal("#3a4743", 0.5, 0.45), pane = glass(), h = 2.9, w = 1.5, R = 1.95; behind(p, round(w, h)); box(p, 0.3, h, 0.34, -R + 0.02, h / 2, 0.2, iron); box(p, 0.3, h, 0.34, R - 0.02, h / 2, 0.2, iron);
  const wall = poly([[-2.2, 0], [2.2, 0], [2.2, 5.85], [-2.2, 5.85]]); wall.holes.push(round(R, h)); extrude(p, wall, 0.16, stone); box(p, 4.5, 0.16, 0.5, 0, 5.9, 0.2, iron);
  const a = round(R, h); a.holes.push(round(w, h)); extrude(p, a, 0.04, pane, 0.1); [R, w].forEach((r) => { const m = add(p, new T.TorusGeometry(r, 0.06, 8, 48, Math.PI), iron, 0, h, 0.26); m.castShadow = false; });
  for (let i = 0; i <= 16; i++) { const t = (i / 16) * Math.PI, m = box(p, 0.035, R - w, 0.06, (Math.cos(t) * (R + w)) / 2, h + (Math.sin(t) * (R + w)) / 2, 0.26, iron); m.rotation.z = t - Math.PI / 2; m.castShadow = false; if (i % 2 === 0 && i && i < 16) { const b = box(p, 0.03, w - 0.5, 0.05, Math.cos(t) * (w / 2 + 0.25), h + Math.sin(t) * (w / 2 + 0.25), 0.2, iron); b.rotation.z = t - Math.PI / 2; } }
  [-1, 1].forEach((k) => { box(p, 0.06, h, 0.1, k * (w + 0.05), h / 2, 0.2, iron); box(p, R - w, 0.7, 0.1, (k * (R + w)) / 2, 0.35, 0.2, iron); [1.4, 2.1].forEach((y) => box(p, R - w, 0.05, 0.08, (k * (R + w)) / 2, y, 0.2, iron)); });
  const top = new T.Shape(); top.absarc(0, h, w, 0, Math.PI, false); top.closePath(); extrude(p, top, 0.03, pane, 0.14); add(p, new T.TorusGeometry(0.5, 0.04, 8, 32, Math.PI), iron, 0, h, 0.22); box(p, w * 2 + 0.2, 0.16, 0.24, 0, h, 0.22, iron);
  box(p, 3.5, 0.62, 0.12, 0, 5.4, 0.22, iron); carved(p, text, 3.3, 0.52, 0, 5.4, 0.29, "#f1ead4", "#26302d"); instances(p, new T.SphereGeometry(0.035, 10, 8), [-1.66, 1.66].flatMap((x) => [5.18, 5.62].map((y) => [x, y, 0.29])), iron);
  return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.1, k), x = -k * 0.74; add(g, new T.BoxGeometry(1.44, h - 0.1, 0.03), pane, x, (h - 0.1) / 2, 0.05).castShadow = false; box(g, 1.46, 0.7, 0.08, x, 0.35, 0.05, iron); [-0.71, -0.24, 0.24, 0.71].forEach((d) => box(g, Math.abs(d) > 0.5 ? 0.08 : 0.035, h - 0.08, 0.08, x + d, (h - 0.08) / 2, 0.05, iron)); [0.72, 1.4, 2.1, 2.78].forEach((y) => box(g, 1.46, 0.05, 0.08, x, y, 0.05, iron)); box(g, 0.04, 0.6, 0.05, -k * 1.36, 1.5, 0.15, metal("#b79a5c", 0.35, 0.6)); return g; });
};

// Art Nouveau: curling green ironwork, like the Paris Métro entrances
export const nouveau = (p, text, ink) => {
  const iron = metal("#4d7358", 0.5, 0.35), wood = matte("#6f4527"), amber = new T.MeshStandardMaterial({ color: "#eba444", emissive: "#e08f2c", emissiveIntensity: 0.6, roughness: 0.3 }), w = 1.2, h = 2.5;
  const line = (r, up = 0) => { const s = new T.Shape(); s.moveTo(-r, 0); s.lineTo(r, 0); s.bezierCurveTo(r * 0.9, 1.2, r * 1.28, 2.2, r * 1.12, h + 0.35 + up); s.bezierCurveTo(r * 0.92, h + 1.2 + up, r * 0.35, h + 1.35 + up, 0, h + 1.35 + up); s.bezierCurveTo(-r * 0.35, h + 1.35 + up, -r * 0.92, h + 1.2 + up, -r * 1.12, h + 0.35 + up); s.bezierCurveTo(-r * 1.28, 2.2, -r * 0.9, 1.2, -r, 0); return s; }; behind(p, line(w));
  const f = poly([[-2.15, 0], [2.15, 0], [2.15, 5.6], [-2.15, 5.6]]); f.holes.push(line(w)); extrude(p, f, 0.2, stone); const ring = line(w + 0.16, 0.14); ring.holes.push(line(w)); extrude(p, ring, 0.12, iron, 0.2, 0.02);
  [-1, 1].forEach((k) => { tube(p, [[k * 1.62, 0, 0.3], [k * 1.5, 1.1, 0.36], [k * 1.86, 2.5, 0.36], [k * 1.72, 3.7, 0.4], [k * 1.95, 4.5, 0.45], [k * 1.72, 5.25, 0.62], [k * 1.35, 5.2, 0.78]], 0.055, iron); add(p, new T.SphereGeometry(0.17, 18, 14), amber, k * 1.28, 5.02, 0.8).scale.y = 1.35; tube(p, [[k * 1.5, 1.1, 0.34], [k * 1.9, 1.7, 0.32], [k * 1.98, 2.3, 0.3], [k * 1.75, 2.45, 0.3], [k * 1.72, 2.15, 0.3]], 0.03, iron); tube(p, [[k * 1.74, 3.6, 0.36], [k * 1.2, 4.05, 0.34], [k * 0.6, 4.15, 0.34], [k * 0.22, 4.42, 0.34], [k * 0.42, 4.6, 0.34], [k * 0.58, 4.42, 0.34]], 0.034, iron); });
  const s = new T.Shape(); s.moveTo(-1.62, 4.72); s.bezierCurveTo(-0.8, 4.58, 0.8, 4.58, 1.62, 4.72); s.bezierCurveTo(1.5, 5.1, 1.5, 5.3, 1.42, 5.4); s.bezierCurveTo(0.7, 5.5, -0.7, 5.5, -1.42, 5.4); s.bezierCurveTo(-1.5, 5.3, -1.5, 5.1, -1.62, 4.72); extrude(p, s, 0.08, matte("#efe3bf"), 0.24, 0.015); carved(p, text, 2.75, 0.74, 0, 5.02, 0.345, "#2e4a38");
  const cut = (k) => { const q = new T.Shape(), pts = line(w).getPoints(24).filter((v) => v.x * k >= -0.001); q.moveTo(0, 0.02); (k > 0 ? pts : [...pts].reverse()).forEach((v) => q.lineTo(v.x, Math.max(0.02, v.y))); q.lineTo(0, h + 1.35); q.closePath(); return q; };
  return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.08, k), q = new T.Group(); q.position.x = -k * w; g.add(q); extrude(q, cut(k), 0.08, wood); const e = new T.Shape(); e.moveTo(k * 0.14, 1.5); e.bezierCurveTo(k * 0.95, 1.3, k * 1.3, 2.6, k * 1.02, 3.0); e.bezierCurveTo(k * 0.8, 3.45, k * 0.3, 3.55, k * 0.14, 3.5); e.closePath(); extrude(q, e, 0.03, amber, 0.075); tube(q, [[k * 0.14, 1.5, 0.12], [k * 0.75, 1.7, 0.12], [k * 1.06, 2.5, 0.12], [k * 0.86, 3.2, 0.12], [k * 0.14, 3.5, 0.12]], 0.03, iron); tube(q, [[k * 0.35, 0.1, 0.11], [k * 0.5, 0.9, 0.11], [k * 0.3, 1.9, 0.12], [k * 0.62, 2.7, 0.12], [k * 0.5, 3.4, 0.12]], 0.026, iron); tube(q, [[k * 0.1, 1.2, 0.12], [k * 0.16, 1.4, 0.2], [k * 0.1, 1.62, 0.12]], 0.022, iron); return g; });
};

// A plain white gallery
export const whitecube = (p, text) => {
  const white = matte("#f1efea", 0.9), steel = metal("#a9abad", 0.3, 0.7), h = 4.1, w = 1.25; behind(p, poly([[-w, 0], [w, 0], [w, h], [-w, h]])); const f = poly([[-2.15, 0], [2.15, 0], [2.15, 5.7], [-2.15, 5.7]]); f.holes.push(poly([[-w, 0], [w, 0], [w, h], [-w, h]])); extrude(p, f, 0.45, white); carved(p, text, 2.9, 0.5, 0, 4.85, 0.46, "#2a2927", "#ffffff");
  return [-1, 1].map((k) => { const g = hinge(p, k * w, 0.2, k), x = -k * (w / 2); box(g, w - 0.01, h, 0.07, x, h / 2, 0.035, white); box(g, 0.035, 1.5, 0.04, -k * (w - 0.14), 1.9, 0.12, steel); return g; });
};
