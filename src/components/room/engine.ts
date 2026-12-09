import * as THREE from "three";

export interface EngineWork {
  id: string;
  title: string;
  artist: string;
  year: string;
  aspect: number;
  src?: string;
}

export interface EngineOptions {
  works: EngineWork[];
  wall: string;
  frame: string;
  light: number;
  whiteCube: boolean;
  door: { kicker: string; title: string; glow: string };
  reducedMotion: boolean;
  onStop: (stop: number, moving: boolean) => void;
  onPickPainting: (index: number) => void;
  onPickDoor: () => void;
  onProgress: (loaded: number, total: number) => void;
}

export interface Engine {
  goTo: (stop: number) => void;
  setViewShift: (px: number) => void;
  dispose: () => void;
  readonly stopCount: number;
}

const HALF = 4.6; // half the room's width
const EYE = 1.6;
const CEIL = 4.4;
const START = 3.4;
const SPACING = 5.4;
const BACK_Z = 3.2;

interface Stop {
  pos: THREE.Vector3;
  yaw: number;
  pitch: number;
  /** for painting stops: what to frame, so the viewing distance can follow the screen shape */
  art?: { side: number; y: number; z: number; w: number; h: number };
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function fontFamily(varName: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function plaqueTexture(work: EngineWork, display: string, sans: string) {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 340;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#f4f0e7";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = "#1c1917";
  let size = 50;
  ctx.font = `italic 500 ${size}px ${display}`;
  let lines = wrap(ctx, work.title, 560);
  if (lines.length > 2) {
    size = 38;
    ctx.font = `italic 500 ${size}px ${display}`;
    lines = wrap(ctx, work.title, 560).slice(0, 3);
  }
  let y = 82;
  for (const l of lines) {
    ctx.fillText(l, 40, y);
    y += size * 1.1;
  }
  ctx.font = `500 26px ${sans}`;
  ctx.fillStyle = "#3d2e24";
  y += 14;
  for (const l of wrap(ctx, work.artist, 560).slice(0, 2)) {
    ctx.fillText(l, 40, y);
    y += 32;
  }
  ctx.font = `400 24px ${sans}`;
  ctx.fillStyle = "#7a6a58";
  ctx.fillText(work.year, 40, y + 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function signTexture(kicker: string, title: string, display: string, sans: string, dark: boolean) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.textAlign = "center";
  ctx.fillStyle = dark ? "rgba(28,25,23,0.75)" : "rgba(247,243,235,0.8)";
  ctx.font = `500 34px ${sans}`;
  ctx.letterSpacing = "10px";
  ctx.fillText(kicker.toUpperCase(), 512, 80);
  ctx.letterSpacing = "0px";
  ctx.fillStyle = dark ? "#1c1917" : "#f7f3eb";
  ctx.font = `400 92px ${display}`;
  ctx.fillText(title, 512, 190);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function floorTexture(whiteCube: boolean) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d")!;
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  if (whiteCube) {
    ctx.fillStyle = "#b9b6b0";
    ctx.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 9000; i++) {
      const v = 160 + rnd() * 50;
      ctx.fillStyle = `rgba(${v},${v - 2},${v - 6},0.25)`;
      ctx.fillRect(rnd() * 1024, rnd() * 1024, 2 + rnd() * 3, 2 + rnd() * 3);
    }
    ctx.strokeStyle = "rgba(90,88,84,0.25)";
    ctx.lineWidth = 2;
    for (let i = 0; i <= 1024; i += 512) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 1024);
      ctx.moveTo(0, i);
      ctx.lineTo(1024, i);
      ctx.stroke();
    }
  } else {
    const plank = 128;
    for (let x = 0; x < 1024; x += plank) {
      let y = -rnd() * 400;
      while (y < 1024) {
        const len = 300 + rnd() * 500;
        const l = 27 + rnd() * 6;
        ctx.fillStyle = `hsl(${24 + rnd() * 8}, ${38 + rnd() * 12}%, ${l}%)`;
        ctx.fillRect(x, y, plank, len);
        for (let g = 0; g < 14; g++) {
          ctx.fillStyle = `rgba(0,0,0,${0.04 + rnd() * 0.06})`;
          ctx.fillRect(x + rnd() * plank, y, 1 + rnd() * 2, len);
        }
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(x, y, plank, 2);
        y += len;
      }
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.fillRect(x, 0, 2, 1024);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

function doorGlowTexture(glow: string) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 380, 10, 128, 300, 360);
  g.addColorStop(0, "#fff3dc");
  g.addColorStop(0.45, "#f0cf9a");
  g.addColorStop(1, glow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createEngine(canvas: HTMLCanvasElement, opts: EngineOptions): Engine {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const wallColor = new THREE.Color(opts.wall);
  scene.background = wallColor.clone().multiplyScalar(0.25);
  scene.fog = new THREE.Fog(scene.background, 18, 46);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.05, 100);
  camera.rotation.order = "YXZ";

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  const display = fontFamily("--font-cormorant", "Georgia, serif");
  const sans = fontFamily("--font-dm-sans", "system-ui, sans-serif");

  // ---- layout -------------------------------------------------------------
  const n = opts.works.length;
  const pairs = Math.ceil(n / 2);
  const END_Z = -(START + (pairs - 1) * SPACING + 4.6);
  const length = BACK_Z - END_Z;
  const midZ = (BACK_Z + END_Z) / 2;

  // ---- architecture -------------------------------------------------------
  const wallMat = track(new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.95 }));
  const trimMat = track(new THREE.MeshStandardMaterial({ color: wallColor.clone().multiplyScalar(0.55), roughness: 0.8 }));

  const sideGeo = track(new THREE.PlaneGeometry(length, CEIL));
  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(sideGeo, wallMat);
    wall.position.set(side * HALF, CEIL / 2, midZ);
    wall.rotation.y = -side * (Math.PI / 2);
    scene.add(wall);
    const base = new THREE.Mesh(track(new THREE.BoxGeometry(0.03, 0.16, length)), trimMat);
    base.position.set(side * (HALF - 0.015), 0.08, midZ);
    scene.add(base);
    const cornice = new THREE.Mesh(track(new THREE.BoxGeometry(0.12, 0.14, length)), trimMat);
    cornice.position.set(side * (HALF - 0.06), CEIL - 0.07, midZ);
    scene.add(cornice);
  }

  const back = new THREE.Mesh(track(new THREE.PlaneGeometry(HALF * 2, CEIL)), wallMat);
  back.position.set(0, CEIL / 2, BACK_Z);
  back.rotation.y = Math.PI;
  scene.add(back);

  // End wall with a doorway cut out.
  const DOOR_W = 1.9;
  const DOOR_H = 2.9;
  const endShape = new THREE.Shape();
  endShape.moveTo(-HALF, 0);
  endShape.lineTo(HALF, 0);
  endShape.lineTo(HALF, CEIL);
  endShape.lineTo(-HALF, CEIL);
  endShape.lineTo(-HALF, 0);
  const hole = new THREE.Path();
  hole.moveTo(-DOOR_W / 2, 0);
  hole.lineTo(-DOOR_W / 2, DOOR_H);
  hole.lineTo(DOOR_W / 2, DOOR_H);
  hole.lineTo(DOOR_W / 2, 0);
  hole.lineTo(-DOOR_W / 2, 0);
  endShape.holes.push(hole);
  const endWall = new THREE.Mesh(track(new THREE.ShapeGeometry(endShape)), wallMat);
  endWall.position.set(0, 0, END_Z);
  scene.add(endWall);

  const glowTex = track(doorGlowTexture(opts.door.glow));
  const doorMat = track(new THREE.MeshBasicMaterial({ map: glowTex, fog: false }));
  const door = new THREE.Mesh(track(new THREE.PlaneGeometry(DOOR_W, DOOR_H)), doorMat);
  door.position.set(0, DOOR_H / 2, END_Z - 0.6);
  scene.add(door);
  // reveal of the doorway (its thickness)
  const revealMat = track(new THREE.MeshStandardMaterial({ color: wallColor.clone().multiplyScalar(0.8), roughness: 0.9 }));
  for (const s of [-1, 1]) {
    const jamb = new THREE.Mesh(track(new THREE.BoxGeometry(0.02, DOOR_H, 0.6)), revealMat);
    jamb.position.set(s * (DOOR_W / 2), DOOR_H / 2, END_Z - 0.3);
    scene.add(jamb);
  }
  const lintel = new THREE.Mesh(track(new THREE.BoxGeometry(DOOR_W, 0.02, 0.6)), revealMat);
  lintel.position.set(0, DOOR_H, END_Z - 0.3);
  scene.add(lintel);
  const archMat = track(new THREE.MeshStandardMaterial({ color: opts.whiteCube ? "#cfcbc3" : "#c9b48e", roughness: 0.6, metalness: 0.2 }));
  for (const s of [-1, 1]) {
    const post = new THREE.Mesh(track(new THREE.BoxGeometry(0.14, DOOR_H + 0.14, 0.05)), archMat);
    post.position.set(s * (DOOR_W / 2 + 0.07), (DOOR_H + 0.14) / 2, END_Z + 0.025);
    scene.add(post);
  }
  const head = new THREE.Mesh(track(new THREE.BoxGeometry(DOOR_W + 0.28, 0.14, 0.05)), archMat);
  head.position.set(0, DOOR_H + 0.07, END_Z + 0.025);
  scene.add(head);

  const signTex = track(signTexture(opts.door.kicker, opts.door.title, display, sans, opts.whiteCube));
  const sign = new THREE.Mesh(
    track(new THREE.PlaneGeometry(2.6, 0.65)),
    track(new THREE.MeshBasicMaterial({ map: signTex, transparent: true, fog: false })),
  );
  sign.position.set(0, DOOR_H + 0.62, END_Z + 0.01);
  scene.add(sign);

  // floor + ceiling
  const floorTex = track(floorTexture(opts.whiteCube));
  floorTex.repeat.set((HALF * 2) / 1.6, length / 1.6);
  const floor = new THREE.Mesh(
    track(new THREE.PlaneGeometry(HALF * 2, length + 1)),
    track(new THREE.MeshStandardMaterial({ map: floorTex, roughness: opts.whiteCube ? 0.7 : 0.45, metalness: 0.05 })),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, midZ - 0.5);
  scene.add(floor);

  const ceiling = new THREE.Mesh(
    track(new THREE.PlaneGeometry(HALF * 2, length)),
    track(new THREE.MeshStandardMaterial({ color: opts.whiteCube ? "#efeeea" : wallColor.clone().multiplyScalar(0.45), roughness: 1 })),
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, CEIL, midZ);
  scene.add(ceiling);
  // a row of soft ceiling lights rather than one glaring skylight
  const panelMat = track(
    new THREE.MeshBasicMaterial({
      color: opts.whiteCube ? "#f4f2ee" : new THREE.Color("#d8c6a6").lerp(wallColor, 0.35).multiplyScalar(0.8),
    }),
  );
  const panelGeo = track(new THREE.PlaneGeometry(1.3, 1.3));
  for (let z = BACK_Z - 2; z > END_Z + 1; z -= 2.7) {
    const panel = new THREE.Mesh(panelGeo, panelMat);
    panel.rotation.x = Math.PI / 2;
    panel.position.set(0, CEIL - 0.01, z);
    scene.add(panel);
  }

  // benches between pairs of paintings
  const benchMat = track(new THREE.MeshStandardMaterial({ color: opts.whiteCube ? "#d8d4cc" : "#3b2a1d", roughness: 0.6 }));
  const benchGeo = track(new THREE.BoxGeometry(0.6, 0.1, 2));
  const legGeo = track(new THREE.BoxGeometry(0.5, 0.36, 0.08));
  for (let p = 0; p < pairs - 1; p++) {
    const z = -(START + p * SPACING + SPACING / 2);
    const top = new THREE.Mesh(benchGeo, benchMat);
    top.position.set(0, 0.42, z);
    scene.add(top);
    for (const dz of [-0.8, 0.8]) {
      const leg = new THREE.Mesh(legGeo, benchMat);
      leg.position.set(0, 0.18, z + dz);
      scene.add(leg);
    }
  }

  // lights
  scene.add(new THREE.HemisphereLight(opts.whiteCube ? 0xffffff : 0xfff1dd, wallColor.clone().multiplyScalar(0.5), opts.whiteCube ? 1.6 : 1.0));
  const fill = new THREE.PointLight(0xffe8c8, opts.whiteCube ? 6 : 4, 0, 1.2);
  fill.position.set(0, CEIL - 0.6, midZ);
  scene.add(fill);
  const doorLight = new THREE.PointLight(0xffd9a0, 6, 6, 1.5);
  doorLight.position.set(0, 1.6, END_Z + 0.6);
  scene.add(doorLight);

  // ---- paintings ----------------------------------------------------------
  const loader = new THREE.TextureLoader();
  const frameMat = track(
    new THREE.MeshStandardMaterial({
      color: opts.frame,
      roughness: opts.whiteCube ? 0.8 : 0.42,
      metalness: opts.whiteCube ? 0 : 0.55,
    }),
  );
  const pickables: THREE.Object3D[] = [];
  const stops: Stop[] = [{ pos: new THREE.Vector3(0, EYE, BACK_Z - 0.9), yaw: 0, pitch: -0.02 }];
  let loaded = 0;
  const imageCount = opts.works.filter((w) => w.src).length;
  opts.onProgress(0, imageCount);

  opts.works.forEach((work, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -(START + Math.floor(i / 2) * SPACING);
    let h = 2.1;
    let w = h * work.aspect;
    if (w > 3.5) {
      w = 3.5;
      h = w / work.aspect;
    }
    const y = Math.max(1.72, 0.75 + h / 2);
    const group = new THREE.Group();
    group.position.set(side * HALF, y, z);
    group.rotation.y = side === -1 ? Math.PI / 2 : -Math.PI / 2;
    scene.add(group);

    const border = opts.whiteCube ? 0.05 : 0.11;
    const frame = new THREE.Mesh(track(new THREE.BoxGeometry(w + border * 2, h + border * 2, 0.07)), frameMat);
    frame.position.z = 0.035;
    group.add(frame);

    const canvasMat = new THREE.MeshStandardMaterial({
      color: work.src ? 0x222222 : 0xdedbd5,
      roughness: work.src ? 0.75 : 0.55,
    });
    track(canvasMat);
    const pic = new THREE.Mesh(track(new THREE.PlaneGeometry(w, h)), canvasMat);
    pic.position.z = 0.072;
    pic.userData = { painting: i };
    frame.userData = { painting: i };
    group.add(pic);
    pickables.push(pic, frame);

    if (work.src) {
      loader.load(work.src, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        track(tex);
        canvasMat.color.set(0xffffff);
        canvasMat.map = tex;
        canvasMat.emissive.set(0xffffff);
        canvasMat.emissiveMap = tex;
        canvasMat.emissiveIntensity = 0.32;
        canvasMat.needsUpdate = true;
        loaded++;
        opts.onProgress(loaded, imageCount);
      }, undefined, () => {
        loaded++;
        opts.onProgress(loaded, imageCount);
      });
    }

    // wall label to the viewer's right of the painting
    const plaque = new THREE.Mesh(
      track(new THREE.PlaneGeometry(0.42, 0.223)),
      track(new THREE.MeshStandardMaterial({ map: track(plaqueTexture(work, display, sans)), roughness: 0.9 })),
    );
    plaque.position.set(w / 2 + border + 0.42, 1.32 - y, 0.01);
    plaque.userData = { painting: i };
    group.add(plaque);
    pickables.push(plaque);

    // picture light
    const spot = new THREE.SpotLight(0xfff0d8, 26 * opts.light, 9, 0.5, 0.75, 1.4);
    const dist = 2.2;
    spot.position.set(side * (HALF - dist), CEIL - 0.3, z);
    spot.target.position.set(side * HALF, y, z);
    spot.angle = Math.min(0.9, Math.atan((Math.max(w, h) / 2 + 0.45) / Math.hypot(dist, CEIL - 0.3 - y)));
    scene.add(spot, spot.target);

    stops.push({
      pos: new THREE.Vector3(),
      yaw: side === -1 ? Math.PI / 2 : -Math.PI / 2,
      pitch: 0,
      art: { side, y, z, w: w + border * 2 + 0.9, h: h + border * 2 },
    });
  });

  door.userData = { door: true };
  sign.userData = { door: true };
  pickables.push(door, sign);
  stops.push({ pos: new THREE.Vector3(0, EYE, END_Z + 6.4), yaw: 0, pitch: 0.06 });

  // Stand far enough back that the painting (and its label) fits the screen.
  function frame(stop: Stop) {
    const a = stop.art;
    if (!a) return;
    const vHalf = THREE.MathUtils.degToRad(camera.fov / 2);
    const hHalf = Math.atan(Math.tan(vHalf) * camera.aspect);
    const fitW = (a.w / 2 + 0.25) / Math.tan(hHalf);
    const fitH = (a.h / 2 + 0.45) / Math.tan(vHalf);
    const d = Math.min(HALF * 2 - 0.6, Math.max(2.3, fitW, fitH));
    // shift sideways a little so the label sits in view too
    stop.pos.set(a.side * (HALF - d), EYE, a.z + a.side * 0.2);
    stop.pitch = Math.atan2(a.y - EYE, d) * 0.85;
  }

  // ---- camera motion -------------------------------------------------------
  const view = { pos: stops[0].pos.clone(), yaw: stops[0].yaw, pitch: stops[0].pitch };
  let current = 0;
  let tween: { from: Stop; to: Stop; t0: number; dur: number } | null = null;
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  let viewShift = 0;
  let viewShiftTarget = 0;

  function goTo(stop: number) {
    const target = Math.max(0, Math.min(stops.length - 1, stop));
    if (target === current && !tween) return;
    const from: Stop = { pos: view.pos.clone(), yaw: view.yaw, pitch: view.pitch };
    const to = stops[target];
    frame(to);
    const dist = from.pos.distanceTo(to.pos);
    const dur = opts.reducedMotion ? 1 : Math.min(2400, 900 + dist * 110 + Math.abs(to.yaw - from.yaw) * 180);
    tween = { from, to, t0: performance.now(), dur };
    current = target;
    opts.onStop(current, true);
  }

  // ---- input ---------------------------------------------------------------
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function pick(clientX: number, clientY: number) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    return hit?.object.userData as { painting?: number; door?: boolean } | undefined;
  }

  let down: { x: number; y: number; t: number } | null = null;
  const onDown = (e: PointerEvent) => {
    down = { x: e.clientX, y: e.clientY, t: performance.now() };
  };
  const onUp = (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    down = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      goTo(current + (dx < 0 ? 1 : -1));
      return;
    }
    if (Math.hypot(dx, dy) > 10) return;
    const hit = pick(e.clientX, e.clientY);
    if (!hit) return;
    if (hit.door) {
      if (current === stops.length - 1 && !tween) opts.onPickDoor();
      else goTo(stops.length - 1);
    } else if (hit.painting !== undefined) {
      if (current === hit.painting + 1 && !tween) opts.onPickPainting(hit.painting);
      else goTo(hit.painting + 1);
    }
  };
  let hoverQueued = false;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "mouse") {
      const r = canvas.getBoundingClientRect();
      look.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      look.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!hoverQueued) {
        hoverQueued = true;
        requestAnimationFrame(() => {
          hoverQueued = false;
          canvas.style.cursor = pick(e.clientX, e.clientY) ? "pointer" : "default";
        });
      }
    }
  };
  const onLeave = () => {
    look.tx = 0;
    look.ty = 0;
  };
  let wheelAcc = 0;
  let wheelLock = 0;
  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const now = performance.now();
    if (now < wheelLock) return;
    wheelAcc += e.deltaY + e.deltaX;
    if (Math.abs(wheelAcc) > 60) {
      goTo(current + Math.sign(wheelAcc));
      wheelAcc = 0;
      wheelLock = now + 950;
    }
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("wheel", onWheel, { passive: false });

  // ---- sizing + loop -------------------------------------------------------
  let width = 1;
  let height = 1;
  const resize = () => {
    const r = canvas.parentElement!.getBoundingClientRect();
    width = Math.max(1, r.width);
    height = Math.max(1, r.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // a narrow phone screen needs a wider lens to fit a painting
    camera.fov = width / height < 0.8 ? 72 : 55;
    camera.updateProjectionMatrix();
    if (!tween && stops[current]?.art) {
      frame(stops[current]);
      view.pos.copy(stops[current].pos);
      view.pitch = stops[current].pitch;
    }
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement!);
  resize();

  let raf = 0;
  let last = performance.now();
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    let bob = 0;
    if (tween) {
      const t = Math.min(1, (now - tween.t0) / tween.dur);
      const k = ease(t);
      view.pos.lerpVectors(tween.from.pos, tween.to.pos, k);
      view.yaw = THREE.MathUtils.lerp(tween.from.yaw, tween.to.yaw, k);
      view.pitch = THREE.MathUtils.lerp(tween.from.pitch, tween.to.pitch, k);
      bob = opts.reducedMotion ? 0 : Math.sin(t * Math.PI) * -0.03;
      if (t >= 1) {
        tween = null;
        opts.onStop(current, false);
      }
    }
    const s = 1 - Math.exp(-dt * 4);
    look.x += (look.tx - look.x) * s;
    look.y += (look.ty - look.y) * s;
    viewShift += (viewShiftTarget - viewShift) * (1 - Math.exp(-dt * 6));
    camera.position.copy(view.pos);
    camera.position.y += bob;
    camera.rotation.y = view.yaw - look.x * 0.1;
    camera.rotation.x = view.pitch - look.y * 0.05;
    if (Math.abs(viewShift) > 0.5) camera.setViewOffset(width, height, viewShift, 0, width, height);
    else camera.clearViewOffset();
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(loop);
  opts.onStop(0, false);

  return {
    goTo,
    setViewShift: (px: number) => {
      viewShiftTarget = px;
    },
    get stopCount() {
      return stops.length;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("wheel", onWheel);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
