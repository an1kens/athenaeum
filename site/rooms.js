// Every wing: an eight-sided in-between room with three doors, and the three painting rooms behind them.
// Both are built in the wing's own style: greek, renaissance, gothic or modern.
import * as T from "three";
import { stone, glow, add, box, poly, extrude, instances, shaft, lathe, canvasTex, carved } from "./parts.js";
import { styles } from "./hall.js?v=7";
import * as D from "./doors.js?v=2";
const TAU = Math.PI * 2;
const recolour = (g, mat) => g.traverse((o) => { if (o.material === stone) o.material = mat; });
const std = (color, roughness = 0.85, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness, side: T.DoubleSide });
const round = (r, h, y0 = 0) => { const q = new T.Shape(); q.moveTo(-r, y0); q.lineTo(r, y0); q.lineTo(r, h); q.absarc(0, h, r, 0, Math.PI, false); q.closePath(); return q; };
const pointed = (r, h, y0 = 0) => { const q = new T.Shape(), c = r * 2, n = 18; q.moveTo(-r, y0); q.lineTo(r, y0); for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 3); q.lineTo(Math.cos(a) * c - r, h + Math.sin(a) * c); } for (let i = n - 1; i >= 0; i--) { const a = (i / n) * (Math.PI / 3); q.lineTo(r - Math.cos(a) * c, h + Math.sin(a) * c); } q.closePath(); return q; };
const rect = (w, h) => poly([[-w, 0], [w, 0], [w, h], [-w, h]]);
const ringOf = (outer, inner) => { outer.holes.push(inner); return outer; };
const curve = (p, pts, rad, mat) => add(p, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((v) => new T.Vector3(...v))), 40, rad, 8), mat);

// Each wing's stone sits halfway between the pale hall and the average colour of its own three rooms.
const WING = [
  { style: "greek", mid: "#9a9484", low: "#8b8577", tiles: ["#a39d8c", "#8d8777", "#777162"], doors: [D.egyptian, styles.greek, D.romanesque], scale: [0.93, 0.82, 0.93] },
  { style: "renaissance", mid: "#a0987f", low: "#8c846c", tiles: ["#aba38b", "#867e68", "#776f5a"], doors: [styles.renaissance, D.baroque, D.rococo], scale: [0.9, 0.93, 0.97] },
  { style: "gothic", mid: "#a19f8d", low: "#8b8979", tiles: ["#a8a694", "#8d8b7c", "#797768"], doors: [D.neoclassical, styles.romantic, D.ironglass], scale: [1, 0.84, 1] },
  { style: "modern", mid: "#cac6b7", low: "#b4b0a2", tiles: ["#c3bfb1", "#c3bfb1", "#b3afa1"], doors: [D.nouveau, styles.modernist, D.whitecube], scale: [1, 0.96, 1] },
];
const LINES = { "ancient-world": ["ANCIENT", "WORLD"], "classical-antiquity": ["CLASSICAL", "ANTIQUITY"], "post-impressionism": ["POST-", "IMPRESSIONISM"] };

// ---- the room between the hall and the paintings
export const HOME = { x: 0, z: 4.1 };
export function anteroom(rooms, wing) {
  const K = WING[wing], S = K.style;
  const A = 6.5, TOP = 6.9, face = 2 * A * Math.tan(Math.PI / 8), mid = std(K.mid), low = std(K.low), s = new T.Scene(); s.background = new T.Color(K.low); // halfway between the pale hall and the dark rooms
  const at = (deg, r) => { const a = (deg * Math.PI) / 180; return [Math.sin(a) * r, -Math.cos(a) * r, -a]; };
  const side = (deg, r) => { const [x, z, ry] = at(deg, r), g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); return g; };
  const ft = canvasTex(1024, 1024, (g, W) => { const n = 8, c = W / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = K.tiles[(i + j) % 2]; g.fillRect(i * c, j * c, c, c); g.strokeStyle = K.tiles[2]; g.lineWidth = 2; g.strokeRect(i * c, j * c, c, c); } }); ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set(1.5, 1.5);
  const floor = add(s, new T.PlaneGeometry(16, 16), new T.MeshStandardMaterial({ map: ft, roughness: 0.6 })); floor.rotation.x = -Math.PI / 2;
  const faces = [...Array(8)].map((_, i) => { const g = side(i * 45, A), w = add(g, new T.PlaneGeometry(face + 0.1, TOP + 1.2), mid, 0, (TOP + 1.2) / 2, 0); w.castShadow = false; if (i > 1 && i < 7 && S !== "modern") box(g, face, 0.5, 0.14, 0, 0.25, 0.07, mid); return g; });
  const corners = [...Array(8)].map((_, i) => at(22.5 + i * 45, A / Math.cos(Math.PI / 8) - 0.28)), blank = faces.slice(2, 7), CR = A / Math.cos(Math.PI / 8), still = (m) => ((m.castShadow = false), m);
  // a ceiling rising to the middle, drawn as rings of [radius, height], with a rib up every corner
  const vault = (pts, rib, mat) => { const m = still(add(s, new T.LatheGeometry(pts.map(([q, y]) => new T.Vector2(q, y)), 8, Math.PI / 8), low)); m.geometry = m.geometry.toNonIndexed(); m.geometry.computeVertexNormals(); for (let i = 0; i < 8; i++) { const t = Math.PI / 8 + (i * Math.PI) / 4; still(curve(s, pts.map(([q, y]) => [Math.sin(t) * (q - 0.04), y - 0.04, Math.cos(t) * (q - 0.04)]), rib, mat)); } };
  if (S === "greek") {
  faces.forEach((g) => { box(g, face + 0.1, 0.36, 0.3, 0, TOP - 0.6, 0.12, mid); box(g, face + 0.1, 0.5, 0.22, 0, TOP - 0.17, 0.1, mid); box(g, face + 0.3, 0.16, 0.6, 0, TOP + 0.15, 0.22, mid);
    [...Array(7)].forEach((_, j) => [-0.11, 0, 0.11].forEach((d) => (box(g, 0.08, 0.46, 0.05, -2.31 + j * 0.77 + d, TOP - 0.17, 0.23, low).castShadow = false)));  }); // the three-bar blocks of a Greek temple
  instances(s, shaft(TOP - 1.35, 0.34, 0.26, 18), corners.map(([x, z, r]) => [x, 0.15, z, r]), mid); instances(s, new T.BoxGeometry(0.85, 0.15, 0.85), corners.map(([x, z, r]) => [x, 0.075, z, r]), mid); instances(s, lathe([[0.26, 0], [0.3, 0.05], [0.44, 0.24], [0, 0.24]], 32), corners.map(([x, z]) => [x, TOP - 1.2, z]), mid); instances(s, new T.BoxGeometry(0.95, 0.18, 0.95), corners.map(([x, z, r]) => [x, TOP - 0.87, z, r]), mid);
  const ceil = add(s, new T.PlaneGeometry(16, 16), low, 0, TOP + 1, 0); ceil.rotation.x = Math.PI / 2; ceil.castShadow = false; // ceiling of sunken squares
  const beams = [...Array(11)].map((_, i) => -6.25 + i * 1.25); instances(s, new T.BoxGeometry(0.26, 0.5, 14), beams.map((x) => [x, TOP + 0.78, 0]), mid).castShadow = false; instances(s, new T.BoxGeometry(14, 0.5, 0.26), beams.map((z) => [0, TOP + 0.78, z]), mid).castShadow = false;
  }
  if (S === "renaissance") {
    faces.forEach((g) => { box(g, face + 0.1, 0.3, 0.26, 0, TOP - 0.85, 0.12, mid); box(g, face + 0.1, 0.5, 0.16, 0, TOP - 0.45, 0.08, mid); box(g, face + 0.3, 0.2, 0.62, 0, TOP - 0.02, 0.28, mid); still(instances(g, new T.BoxGeometry(0.12, 0.14, 0.14), [...Array(22)].map((_, j) => [-2.63 + j * 0.25, TOP - 0.19, 0.3]), mid)); });
    blank.forEach((g) => { extrude(g, ringOf(round(1.45, 3.2, 0.7), round(1.22, 3.2, 0.9)), 0.14, mid, 0, 0.02); still(extrude(g, round(1.22, 3.2, 0.9), 0.02, low)); box(g, 0.3, 0.5, 0.26, 0, 4.6, 0.12, mid); [-1, 1].forEach((k) => still(add(g, new T.TorusGeometry(0.24, 0.045, 10, 32), mid, k * 1.75, 4.75, 0.04))); });
    const col = (y) => corners.map(([x, z, q]) => [x, y, z, q]); instances(s, new T.BoxGeometry(0.85, 0.55, 0.85), col(0.275), mid); instances(s, lathe([[0.4, 0], [0.41, 0.09], [0.32, 0.15], [0.36, 0.23], [0.3, 0.28]], 32), col(0.55), mid); instances(s, new T.CylinderGeometry(0.24, 0.29, TOP - 2.45, 32), col(0.83 + (TOP - 2.45) / 2), mid); instances(s, lathe([[0.24, 0], [0.28, 0.05], [0.25, 0.1], [0.3, 0.34], [0.44, 0.56], [0, 0.56]], 32), col(TOP - 1.64), mid); instances(s, new T.BoxGeometry(0.86, 0.12, 0.86), col(TOP - 1.02), mid);
    instances(s, new T.SphereGeometry(0.09, 10, 8), corners.flatMap(([x, z]) => [...Array(8)].map((_, i) => [x + Math.cos((i * TAU) / 8) * 0.36, TOP - 1.2, z + Math.sin((i * TAU) / 8) * 0.36])), mid);
    const prof = [...Array(11)].map((_, i) => { const a = (i / 10) * 1.36; return [CR * Math.cos(a), TOP + 0.05 + 3 * Math.sin(a)]; }); vault(prof, 0.12, mid); [2, 4, 6, 8].forEach((i) => { const [q, y] = prof[i], c = [...Array(8)].map((_, k) => { const t = Math.PI / 8 + (k * Math.PI) / 4; return new T.Vector3(Math.sin(t) * (q - 0.05), y - 0.05, Math.cos(t) * (q - 0.05)); }); c.forEach((v, k) => still(add(s, new T.TubeGeometry(new T.LineCurve3(v, c[(k + 1) % 8]), 1, 0.075, 6), mid))); for (let k = 0; k < 8; k++) { const t = (k * Math.PI) / 4, p0 = prof[i - 1], e = Math.cos(Math.PI / 8); const o = still(add(s, new T.SphereGeometry(0.3 - i * 0.02, 14, 8), mid, Math.sin(t) * (p0[0] * e - 0.04), p0[1] - 0.04, Math.cos(t) * (p0[0] * e - 0.04))); o.scale.y = 0.45; } });
    still(add(s, new T.SphereGeometry(0.95, 24, 12), mid, 0, TOP + 2.98, 0)).scale.y = 0.25;
  }
  if (S === "gothic") {
    blank.forEach((g) => [-1, 1].forEach((k) => { const m = extrude(g, ringOf(pointed(0.98, 3.5, 0.6), pointed(0.82, 3.5, 0.75)), 0.16, mid, 0, 0.02); m.position.x = k * 1.06; const n = still(extrude(g, pointed(0.82, 3.5, 0.75), 0.02, low)); n.position.x = k * 1.06; const t = still(add(g, new T.TorusGeometry(0.34, 0.05, 8, 28), mid, k * 1.06, 4.05, 0.08)); [-1, 1].forEach((d) => { const q = still(extrude(g, ringOf(pointed(0.38, 2.95, 0.75), pointed(0.31, 2.95, 0.82)), 0.08, mid)); q.position.x = k * 1.06 + d * 0.41; }); t.castShadow = false; }));
    const cl = (y) => corners.flatMap(([x, z]) => { const a = Math.atan2(z, x), d = [[0, 0.2], [1.3, 0.24], [-1.3, 0.24]]; return d.map(([o, l]) => [x - Math.cos(a + o) * l, y, z - Math.sin(a + o) * l]); }), H = 6; instances(s, new T.CylinderGeometry(0.28, 0.28, H, 20), corners.map(([x, z]) => [x, H / 2, z]), mid); instances(s, new T.CylinderGeometry(0.1, 0.1, H, 14), cl(H / 2), mid); instances(s, lathe([[0.2, 0], [0.2, 0.3], [0.13, 0.42]], 16), cl(0), mid); instances(s, lathe([[0.11, 0], [0.14, 0.05], [0.12, 0.1], [0.22, 0.34], [0, 0.34]], 16), cl(H - 0.3), mid); instances(s, new T.CylinderGeometry(0.5, 0.42, 0.16, 8), corners.map(([x, z]) => [x, H + 0.1, z]), mid);
    faces.forEach((g) => box(g, face + 0.2, 0.2, 0.36, 0, H + 0.22, 0.16, mid));
    const prof = [...Array(13)].map((_, i) => { const a = (i / 12) * (Math.PI / 3); return [CR * (2 * Math.cos(a) - 1) + 0.01, H + 0.3 + 4 * (Math.sin(a) / Math.sin(Math.PI / 3))]; }); vault(prof, 0.13, mid); // two arcs meeting in a point
    const e = Math.cos(Math.PI / 8); for (let i = 0; i < 8; i++) { const t = (i * Math.PI) / 4; still(curve(s, prof.map(([q, y]) => [Math.sin(t) * (q * e - 0.03), y - 0.03, Math.cos(t) * (q * e - 0.03)]), 0.07, mid)); }
    still(add(s, new T.SphereGeometry(0.36, 20, 12), mid, 0, H + 4.22, 0)).scale.y = 0.6;
  }
  if (S === "modern") {
    const steel = std("#a3a19a", 0.5, 0.1), lit = new T.MeshBasicMaterial({ color: "#fffdf6" }); instances(s, new T.BoxGeometry(0.16, TOP, 0.16), corners.map(([x, z, q]) => [x * 0.985, TOP / 2, z * 0.985, q]), steel);
    faces.forEach((g) => { still(box(g, face, 0.05, 0.3, 0, TOP - 0.02, 0.2, lit)); still(box(g, face, 0.08, 0.03, 0, 0.04, 0.02, steel)); }); still(add(s, new T.CylinderGeometry(CR - 0.5, CR - 0.5, 0.3, 8, 1, false, Math.PI / 8), mid, 0, TOP + 0.02, 0)); [-1.6, 1.6].forEach((x) => still(box(s, 0.16, 0.03, 7, x, TOP - 0.145, 0, lit)));
    const c = still(add(s, new T.PlaneGeometry(16, 16), mid, 0, TOP + 0.3, 0)); c.rotation.x = Math.PI / 2;
  }
  const ink = "#241f15";
  const doors = rooms.map((r, i) => { const deg = (i - 1) * 45, g = side(deg, A - 0.02), inner = new T.Group(); g.add(inner); const leaves = K.doors[i](inner, LINES[r.slug] || [r.title.toUpperCase()], ink); inner.scale.setScalar(K.scale[i]); recolour(g, mid); g.traverse((o) => { if (S === "modern" && o.material?.color?.getHexString() === "efe3c3") o.material = std("#d6d2c4"); }); const a = (deg * Math.PI) / 180; return { name: r.title, leaves, group: g, deg, front: [Math.sin(a) * (A - 2.6), -Math.cos(a) * (A - 2.6)], inside: [Math.sin(a) * (A + 0.2), -Math.cos(a) * (A + 0.2)] }; });
  s.add(new T.HemisphereLight(0xfffaf0, 0xc9bea2, 2.7)); const sun = new T.DirectionalLight(0xfff0d4, 1.7); sun.position.set(4, 14, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 34 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true; s.add(sun);
  s.traverse((o) => { if ((o.isInstancedMesh && o.position.y === 0 && o.geometry.type === "BoxGeometry" && o.geometry.parameters.depth + o.geometry.parameters.width > 10)) o.castShadow = false; });
  return { scene: s, doors, boxes: doors.map((d) => new T.Box3().setFromObject(d.group)) };
}

// ---- a painting room: same size, wall colour, floor, benches and lights as before, with the stonework of its wing
const BLANK = canvasTex(4, 4, (g) => { g.fillStyle = "#222"; g.fillRect(0, 0, 4, 4); });
const HALF = 4.6, CEIL = 4.4, START = 3.4, SPACING = 5.4, BACK = 3.2;
const woodTex = () => canvasTex(1024, 1024, (g) => { let k = 7; const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647; for (let x = 0; x < 1024; x += 128) { let y = -rnd() * 400; while (y < 1024) { const len = 300 + rnd() * 500; g.fillStyle = `hsl(${24 + rnd() * 8},${38 + rnd() * 12}%,${27 + rnd() * 6}%)`; g.fillRect(x, y, 128, len); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(0,0,0,${0.04 + rnd() * 0.06})`; g.fillRect(x + rnd() * 128, y, 1 + rnd() * 2, len); } g.fillStyle = "rgba(0,0,0,.45)"; g.fillRect(x, y, 128, 2); y += len; } g.fillStyle = "rgba(0,0,0,.5)"; g.fillRect(x, 0, 2, 1024); } });
const label = (w) => canvasTex(640, 340, (g, W, H) => { g.fillStyle = "#f4f0e7"; g.fillRect(0, 0, W, H); g.fillStyle = "#1c1917"; const fit = (t, size, weight) => { do g.font = `${weight} ${size}px 'Cormorant SC'`; while (g.measureText(t).width > 560 && --size > 18); }; fit(w.artist, 38, 500); g.fillText(w.artist, 40, 88); fit(w.title, 54, 700); g.fillText(w.title, 40, 158); fit(w.date, 36, 500); g.fillText(w.date, 40, 218); fit(w.medium, 34, 500); g.fillText(w.medium, 40, 272); });
const concrete = () => canvasTex(1024, 1024, (g) => { let k = 7; const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647; g.fillStyle = "#b9b6b0"; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 9000; i++) { const v = 160 + rnd() * 50; g.fillStyle = `rgba(${v},${v - 2},${v - 6},.25)`; g.fillRect(rnd() * 1024, rnd() * 1024, 2 + rnd() * 3, 2 + rnd() * 3); } g.strokeStyle = "rgba(90,88,84,.25)"; g.lineWidth = 2; g.strokeRect(0, 0, 512, 1024); g.strokeRect(0, 0, 1024, 512); });
export function gallery(room, next, wing, loaded) {
  const S = WING[wing].style, white = room.slug === "modernism" || room.slug === "contemporary";
  const s = new T.Scene(), c = new T.Color(room.wall), shade = (k) => c.clone().multiplyScalar(k), n = room.works.length, pairs = Math.ceil(n / 2), END = -(START + (pairs - 1) * SPACING + 4.6), len = BACK - END, midZ = (BACK + END) / 2;
  s.background = shade(0.25); s.fog = new T.Fog(s.background, 18, 46);
  const wall = std(c, 0.95), trim = std(shade(white ? 0.9 : 1.05), 0.85), pale = std(c.clone().lerp(new T.Color("#9a9484"), 0.35), 0.85), top = std(white ? "#efeeea" : shade(0.45), 1), plane = (w, h, m, x, y, z, rx, ry) => { const p = add(s, new T.PlaneGeometry(w, h), m, x, y, z); p.rotation.set(rx, ry, 0); return p; };
  for (const k of [-1, 1]) { plane(len, CEIL, wall, k * HALF, CEIL / 2, midZ, 0, (-k * Math.PI) / 2); box(s, S === "modern" ? 0.03 : 0.1, S === "modern" ? 0.08 : 0.22, len, k * (HALF - (S === "modern" ? 0.015 : 0.05)), S === "modern" ? 0.04 : 0.11, midZ, trim); if (S === "modern") continue; box(s, 0.14, 0.2, len, k * (HALF - 0.07), CEIL - 0.6, midZ, pale); box(s, 0.08, 0.26, len, k * (HALF - 0.04), CEIL - 0.37, midZ, wall); box(s, 0.34, 0.14, len, k * (HALF - 0.17), CEIL - 0.17, midZ, pale); }
  if (S === "greek") { const tri = []; for (let z = BACK - 0.4; z > END; z -= 0.9) for (const d of [-0.1, 0, 0.1]) for (const k of [-1, 1]) tri.push([k * (HALF - 0.1), CEIL - 0.37, z + d]); instances(s, new T.BoxGeometry(0.06, 0.25, 0.07), tri, pale); }
  const spots = [BACK - 0.5, END + 0.5]; for (let p = 0; p < pairs; p++) spots.push(-(START + p * SPACING) + SPACING / 2); // fluted columns between the paintings
  const cols = [...new Set(spots)].filter((z) => z < BACK && z > END).flatMap((z) => [[-HALF + 0.2, 0, z], [HALF - 0.2, 0, z]]), up = (y) => cols.map(([x, , z]) => [x, y, z]);
  if (S === "greek") {instances(s, shaft(CEIL - 1.12, 0.17, 0.135, 14), up(0.12), pale); instances(s, new T.BoxGeometry(0.44, 0.12, 0.44), up(0.06), pale); instances(s, lathe([[0.135, 0], [0.16, 0.04], [0.22, 0.14], [0, 0.14]], 24), up(CEIL - 1), pale); instances(s, new T.BoxGeometry(0.48, 0.16, 0.48), up(CEIL - 0.78), pale); }
  if (S === "renaissance") { const dent = []; for (let z = BACK - 0.1; z > END; z -= 0.2) for (const k of [-1, 1]) dent.push([k * (HALF - 0.2), CEIL - 0.29, z]); instances(s, new T.BoxGeometry(0.12, 0.09, 0.1), dent, pale);
    instances(s, new T.BoxGeometry(0.46, 0.3, 0.46), up(0.15), pale); instances(s, lathe([[0.21, 0], [0.21, 0.05], [0.165, 0.09]], 24), up(0.3), pale); instances(s, new T.CylinderGeometry(0.13, 0.16, CEIL - 1.5, 24), up(0.39 + (CEIL - 1.5) / 2), pale); instances(s, lathe([[0.13, 0], [0.155, 0.03], [0.14, 0.06], [0.17, 0.2], [0.24, 0.3], [0, 0.3]], 24), up(CEIL - 1.13), pale); instances(s, new T.BoxGeometry(0.5, 0.13, 0.5), up(CEIL - 0.765), pale); }
  if (S === "gothic") { const trio = (y) => cols.flatMap(([x, , z]) => { const k = Math.sign(x); return [[x - k * 0.12, y, z], [x + k * 0.04, y, z + 0.13], [x + k * 0.04, y, z - 0.13]]; }), H = 2.95; instances(s, new T.CylinderGeometry(0.06, 0.06, H, 14), trio(H / 2), pale); instances(s, lathe([[0.1, 0], [0.1, 0.18], [0.07, 0.25]], 14), trio(0), pale); instances(s, lathe([[0.065, 0], [0.085, 0.03], [0.075, 0.06], [0.125, 0.2], [0, 0.2]], 14), trio(H - 0.16), pale);
    [...new Set(cols.map((c) => c[2]))].forEach((z) => [-1, 1].forEach((k) => [[0, 0.07], [-0.13, 0.045], [0.13, 0.045]].forEach(([d, q]) => curve(s, [...Array(12)].map((_, i) => { const t = i / 11; return [k * (HALF - 0.28) * (1 - t), 3.02 + (1.32 * Math.sin(t * 1.2)) / Math.sin(1.2), z + d]; }), q, pale)))); }
  plane(HALF * 2, CEIL, wall, 0, CEIL / 2, BACK, 0, Math.PI); const DW = 1.9, DH = 2.7, es = poly([[-HALF, 0], [HALF, 0], [HALF, CEIL], [-HALF, CEIL]]); const gap = (o = 0) => (S === "renaissance" ? round(DW / 2 + o, 1.8) : S === "gothic" ? pointed(DW / 2 + o, 1.35) : S === "modern" ? rect(DW / 2 + o, DH + o) : poly([[-DW / 2, 0], [DW / 2, 0], [DW / 2 - 0.06, DH], [-DW / 2 + 0.06, DH]])); es.holes.push(gap()); add(s, new T.ShapeGeometry(es), wall, 0, 0, END);
  const light = canvasTex(256, 512, (g) => { const r = g.createRadialGradient(128, 380, 10, 128, 300, 360); r.addColorStop(0, "#fff3dc"); r.addColorStop(0.45, "#f0cf9a"); r.addColorStop(1, next.wall); g.fillStyle = r; g.fillRect(0, 0, 256, 512); });
  const door = add(s, new T.PlaneGeometry(DW + 0.6, 3.3), new T.MeshBasicMaterial({ map: light, fog: false }), 0, 1.65, END - 0.5); door.userData.door = 1;
  const frame = new T.Group(); frame.position.z = END; s.add(frame); if (S !== "greek") { if (S === "modern") extrude(frame, ringOf(gap(0.06), gap()), 0.08, std("#3a3b3c", 0.4, 0.5)); else [[0.24, 0.1], [0.12, 0.17]].forEach(([o, d]) => extrude(frame, ringOf(gap(o), gap()), d, pale, 0, 0.012)); extrude(frame, ringOf(gap(0.02), gap()), 0.5, trim, -0.5); } else { [-1, 1].forEach((k) => { extrude(frame, poly([[k * DW / 2, 0], [k * (DW / 2 + 0.26), 0], [k * (DW / 2 + 0.2), DH + 0.2], [k * (DW / 2 - 0.06), DH + 0.2]]), 0.12, pale); box(frame, 0.02, DH, 0.5, (k * DW) / 2, DH / 2, -0.25, trim); }); box(frame, DW + 0.4, 0.2, 0.14, 0, DH + 0.1, 0.07, pale); box(frame, 2.9, 0.1, 0.3, 0, DH + 0.28, 0.13, pale); }
  const sign = add(s, new T.PlaneGeometry(2.7, 0.5), new T.MeshBasicMaterial({ transparent: true, fog: false, map: canvasTex(1080, 200, (g, W) => { g.textAlign = "center"; g.fillStyle = white ? "#1c1917" : "#f7f3eb"; g.font = "700 108px 'Cormorant SC'"; g.fillText(next.title, W / 2, 132); }) }), 0, S === "gothic" ? 3.5 : DH + 0.6, END + 0.02); sign.userData.door = 1;
  const ft = white ? concrete() : woodTex(); ft.wrapS = ft.wrapT = T.RepeatWrapping; ft.repeat.set((HALF * 2) / 1.6, len / 1.6); plane(HALF * 2, len + 1, new T.MeshStandardMaterial({ map: ft, roughness: white ? 0.7 : 0.45, metalness: 0.05 }), 0, 0, midZ - 0.5, -Math.PI / 2, 0);
  plane(HALF * 2, len, top, 0, CEIL, midZ, Math.PI / 2, 0);
  if (S === "greek" || S === "renaissance") { const lx = [...Array(6)].map((_, i) => -3.83 + i * 1.53), lz = []; for (let z = BACK; z > END; z -= 1.53) lz.push(z); instances(s, new T.BoxGeometry(0.16, 0.14, len), lx.map((x) => [x, CEIL - 0.07, midZ]), trim); instances(s, new T.BoxGeometry(HALF * 2, 0.14, 0.16), lz.map((z) => [0, CEIL - 0.07, z]), trim); if (S === "renaissance") instances(s, lathe([[0, -0.08], [0.12, -0.06], [0.2, 0]], 12), lz.flatMap((z) => lx.slice(0, 5).map((x) => [x + 0.765, CEIL, z - 0.765])), pale); }
  if (S === "gothic") box(s, 0.14, 0.1, len, 0, CEIL - 0.05, midZ, trim);
  if (S === "modern") { const lit = new T.MeshBasicMaterial({ color: white ? "#fffefa" : "#cfc9ba" }); [-1.9, 1.9].forEach((x) => box(s, 0.12, 0.03, len - 1, x, CEIL - 0.015, midZ, lit)); }
  const bench = std(white ? "#d8d4cc" : "#3b2a1d", 0.6); for (let p = 0; p < pairs - 1; p++) { const z = -(START + p * SPACING + SPACING / 2); box(s, 0.6, 0.1, 2, 0, 0.42, z, bench); [-0.8, 0.8].forEach((d) => box(s, 0.5, 0.36, 0.08, 0, 0.18, z + d, bench)); }
  s.add(new T.HemisphereLight(white ? 0xffffff : 0xfff1dd, shade(0.5), white ? 1.6 : 1)); const fill = new T.PointLight(0xffe8c8, white ? 6 : 4, 0, 1.2); fill.position.set(0, CEIL - 0.6, midZ); s.add(fill); const dl = new T.PointLight(0xffd9a0, 6, 6, 1.5); dl.position.set(0, 1.6, END + 0.6); s.add(dl);
  const gold = std(room.frame, white ? 0.8 : 0.42, white ? 0 : 0.55), B = white ? 0.05 : 0.11, picks = [door, sign], loader = new T.TextureLoader(), stops = [{ pos: new T.Vector3(0, 1.6, BACK - 0.9), yaw: 0, pitch: -0.02 }];
  room.works.forEach((w, i) => {
    const k = i % 2 ? 1 : -1, z = -(START + Math.floor(i / 2) * SPACING); let h = w.small ? 1.15 : 2.1, wd = h * w.aspect; if (wd > 3.1) { wd = 3.1; h = wd / w.aspect; } const y = 1.8, g = new T.Group(); g.position.set(k * HALF, y, z); g.rotation.y = (-k * Math.PI) / 2; s.add(g);
    const fr = poly([[-wd / 2 - B, -h / 2 - B], [wd / 2 + B, -h / 2 - B], [wd / 2 + B, h / 2 + B], [-wd / 2 - B, h / 2 + B]]); fr.holes.push(poly([[-wd / 2, -h / 2], [wd / 2, -h / 2], [wd / 2, h / 2], [-wd / 2, h / 2]])); const f = extrude(g, fr, 0.07, gold, 0.01, 0.015), m = new T.MeshStandardMaterial({ map: BLANK, emissiveMap: BLANK, emissive: 0xffffff, emissiveIntensity: 0.32, roughness: 0.75 }), pic = add(g, new T.PlaneGeometry(wd, h), m, 0, 0, 0.045);
    loader.load(`art/${w.id}.jpg`, (t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; m.map = m.emissiveMap = t; loaded(t); });
    const tag = add(g, new T.PlaneGeometry(0.42, 0.223), new T.MeshStandardMaterial({ map: label(w), roughness: 0.9 }), wd / 2 + 0.42, 1.32 - y, 0.01); [f, pic, tag].forEach((o) => { o.userData.art = i; picks.push(o); });
    const sp = new T.SpotLight(0xfff0d8, 26 * room.light, 9, 0.5, 0.75, 1.4); sp.position.set(k * (HALF - 2.2), CEIL - 0.3, z); sp.target.position.set(k * HALF, y, z); sp.angle = Math.min(0.9, Math.atan((Math.max(wd, h) / 2 + 0.45) / Math.hypot(2.2, CEIL - 0.3 - y))); s.add(sp, sp.target);
    stops.push({ pos: new T.Vector3(), yaw: k < 0 ? Math.PI / 2 : -Math.PI / 2, pitch: 0, art: { k, y, z, w: wd + 1.12, h: h + 0.22 } });
  });
  stops.push({ pos: new T.Vector3(0, 1.6, END + 6.4), yaw: 0, pitch: 0.06 });
  s.traverse((o) => (o.castShadow = o.receiveShadow = false));
  // stand far enough back that the painting and its plaque fit the screen
  const fit = (st, cam, fx = 1, fy = 1) => { const a = st.art; if (!a) return st; const v = (cam.fov * Math.PI) / 360, hz = Math.atan(Math.tan(v) * cam.aspect * fx), d = Math.min(HALF * 2 - 0.6, Math.max(2.3, ((fx < 1 || fy < 1 ? a.w - 0.9 : a.w) / 2 + 0.25) / Math.tan(hz), (a.h / 2 + (fy < 1 ? 0.2 : 0.45)) / (Math.tan(v) * fy))); st.pos.set(a.k * (HALF - d), 1.6, a.z + a.k * 0.2); st.pitch = Math.atan2(a.y - 1.6, d) * 0.85; return st; };
  // hand the memory back when the visitor leaves for another wing
  const dispose = () => s.traverse((o) => { o.geometry?.dispose(); if (o.material) { [o.material.map, o.material.emissiveMap].forEach((t) => t && t !== BLANK && t.dispose()); o.material.dispose(); } });
  return { scene: s, stops, picks, fit, end: END, white, dispose };
}
