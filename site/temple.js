// The entrance: a whole Doric temple in pale stone, on white.
import * as T from "three";
import { stone, glow, add, box, poly, extrude, instances, shaft, lathe } from "./parts.js";

export function temple() {
  const s = new T.Scene(); s.background = new T.Color(0xffffff);
  const t = new T.Group(); s.add(t);
  [[15.4, 26, 0.2], [14.5, 25.1, 0.6], [13.6, 24.2, 1.0]].forEach(([w, d, y]) => box(t, w, 0.4, d, 0, y, 0));
  const base = 1.2, H = 5.7, xs = [-6.1, -3.85, -1.45, 1.45, 3.85, 6.1], zs = [...Array(11)].map((_, i) => 11.3 - i * 2.26), at = [];
  zs.forEach((z, i) => (i === 0 || i === 10 ? xs : [xs[0], xs[5]]).forEach((x) => at.push([x, base, z])));
  [-1.45, 1.45].forEach((x) => at.push([x, base, 8.7], [x, base, -8.7]));
  instances(t, shaft(H - 0.75, 0.56, 0.43), at);
  instances(t, lathe([[0.42, 0], [0.46, 0.05], [0.44, 0.1], [0.52, 0.2], [0.68, 0.38], [0.7, 0.45], [0, 0.45]]), at.map(([x, , z]) => [x, base + H - 0.78, z]));
  instances(t, new T.BoxGeometry(1.46, 0.32, 1.46), at.map(([x, , z]) => [x, base + H - 0.17, z]));

  const top = base + H; // beams, then the band of triglyphs, then the cornice
  const ring = (w, d, h, y, th) => { box(t, w, h, th, 0, y, d / 2 - th / 2); box(t, w, h, th, 0, y, -d / 2 + th / 2); box(t, th, h, d - th * 2, w / 2 - th / 2, y, 0); box(t, th, h, d - th * 2, -w / 2 + th / 2, y, 0); };
  ring(13.4, 23.8, 0.82, top + 0.41, 1.15); ring(13.55, 23.95, 0.1, top + 0.87, 1.2); ring(13.3, 23.7, 0.88, top + 1.34, 1.1);
  const tri = [], bar = 0.15;
  const put = (x, z, r) => [-1, 0, 1].forEach((k) => tri.push([x + Math.cos(r) * k * 0.21, top + 1.34, z - Math.sin(r) * k * 0.21, r]));
  for (let i = 0; i < 11; i++) { const x = -6.35 + i * 1.27; put(x, 11.88, 0); put(x, -11.88, 0); }
  for (let i = 0; i < 20; i++) { const z = 11.5 - i * 1.21; put(6.68, z, Math.PI / 2); put(-6.68, z, Math.PI / 2); }
  instances(t, new T.BoxGeometry(bar, 0.86, 0.12), tri);
  box(t, 14.5, 0.3, 24.9, 0, top + 1.93, 0);

  const y = top + 2.08, hw = 7.25, rise = 2.75; // roof
  const tr = (w, h, o = 0) => poly([[-w, y + o], [w, y + o], [0, y + o + h]]);
  extrude(t, tr(hw - 0.1, rise - 0.05), 23.2, stone, -11.6);
  const frame = tr(hw, rise); frame.holes.push(tr(hw - 1.5, rise - 0.57, 0.2)); extrude(t, frame, 0.75, stone, 11.6); extrude(t, frame, 0.75, stone, -12.35);
  const a = Math.atan2(rise, hw), L = Math.hypot(hw, rise) + 0.2;
  [-1, 1].forEach((k) => {
    const g = new T.Group(); g.position.set((k * hw) / 2, y + rise / 2 + 0.1, 0); g.rotation.z = -k * a; t.add(g); box(g, L, 0.16, 25.2, 0, 0, 0);
    instances(g, new T.BoxGeometry(L, 0.1, 0.14), [...Array(26)].map((_, i) => [0, 0.11, -12.4 + i * 0.992]));
  });
  box(t, 0.4, 0.24, 25.2, 0, y + rise + 0.18, 0);

  const ch = H + 0.4, cy = base + ch / 2; // inner chamber with its doorway
  box(t, 0.5, ch, 14.4, -4, cy, 0); box(t, 0.5, ch, 14.4, 4, cy, 0); box(t, 8, ch, 0.5, 0, cy, -7);
  [-1, 1].forEach((k) => box(t, 2.7, ch, 0.5, k * 2.6, cy, 7)); box(t, 2.6, 1.3, 0.5, 0, base + 5.45, 7);
  extrude(t, (() => { const f = poly([[-1.7, base], [1.7, base], [1.55, base + 5.1], [-1.55, base + 5.1]]); f.holes.push(poly([[-1.25, base], [1.25, base], [1.12, base + 4.7], [-1.12, base + 4.7]])); return f; })(), 0.25, stone, 7.2);
  const light = add(t, new T.PlaneGeometry(2.6, 4.9), glow, 0, base + 2.4, 6.9); light.castShadow = false;
  box(t, 13, 0.2, 23.4, 0, top + 0.1, 0);

  const floor = add(s, new T.PlaneGeometry(400, 400), new T.ShadowMaterial({ opacity: 0.1 })); floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
  s.add(new T.HemisphereLight(0xfff4d8, 0xe2bf72, 1.7));
  const sun = new T.DirectionalLight(0xffefc6, 3.1); sun.position.set(-17, 31, 20); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 5, far: 90 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5; s.add(sun);
  return s;
}
