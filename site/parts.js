// Shared building blocks: stone, columns, extruded shapes, carved lettering.
import * as T from "three";
export const STONE = "#f3e6bd";
export const stone = new T.MeshStandardMaterial({ color: STONE, roughness: 0.82, side: T.DoubleSide });
export const glow = new T.MeshBasicMaterial({ color: 0xffffff });

export const add = (p, geo, mat = stone, x = 0, y = 0, z = 0) => {
  const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m;
};
export const box = (p, w, h, d, x, y, z, mat = stone) => add(p, new T.BoxGeometry(w, h, d), mat, x, y, z);
export const poly = (pts) => new T.Shape(pts.map(([x, y]) => new T.Vector2(x, y)));
export const extrude = (p, shape, depth, mat = stone, z = 0, bevel = 0) =>
  add(p, new T.ExtrudeGeometry(shape, { depth, curveSegments: 28, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2 }), mat, 0, 0, z);
export const instances = (p, geo, places, mat = stone) => {
  const m = new T.InstancedMesh(geo, mat, places.length), o = new T.Object3D();
  places.forEach(([x, y, z, ry = 0], i) => { o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); });
  m.castShadow = m.receiveShadow = true; m.frustumCulled = false; p.add(m); return m;
};

// A fluted shaft that swells slightly, the way Greek ones do.
export function shaft(h, r0, r1, flutes = 20) {
  const seg = flutes * 6, rows = 14, pos = [], idx = [];
  for (let j = 0; j <= rows; j++) {
    const t = j / rows, r = r0 + (r1 - r0) * t + r0 * 0.035 * Math.sin(Math.PI * t);
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2, k = r * (1 - 0.085 * Math.abs(Math.sin((a * flutes) / 2)));
      pos.push(Math.cos(a) * k, t * h, Math.sin(a) * k);
    }
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + seg + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export const lathe = (pts, seg = 48) => new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, y)), seg);

export function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
}

// Letters cut into the stone: dark where the cut is in shade, light on its lower edge.
export function carved(p, lines, w, h, x, y, z, ink = "#5d4a1e", light = "#fff6d2") {
  const tex = canvasTex(1536, Math.round((1536 * h) / w), (g, W, H) => {
    g.textAlign = "center"; g.textBaseline = "middle"; const lh = H / lines.length; let size = lh * 0.86;
    g.font = `700 ${size}px 'Cormorant SC'`; const widest = Math.max(...lines.map((l) => g.measureText(l).width)); size *= Math.min(1, (W * 0.94) / widest); g.font = `700 ${size}px 'Cormorant SC'`;
    lines.forEach((l, i) => { const cy = lh * (i + 0.54); g.fillStyle = light; g.fillText(l, W / 2 + 3, cy + 5); g.fillStyle = ink; g.fillText(l, W / 2, cy); });
  });
  const m = add(p, new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.9 }), x, y, z); m.castShadow = false; return m;
}
