import * as T from "three";
import { temple } from "./temple.js?v=7";
import { hall, WINGS } from "./hall.js?v=7";
import { anteroom, gallery, HOME } from "./rooms.js?v=8";
import { ROOMS } from "./works.js?v=4";
import { INTROS } from "./intros.js?v=1";
const $ = (s) => document.querySelector(s), body = document.body, canvas = $("canvas"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
await Promise.all([document.fonts.load("700 40px 'Cormorant SC'"), document.fonts.load("40px Cinzel"), ...["500 17px", "700 25px", "italic 700 25px"].map((f) => document.fonts.load(f + " 'Cormorant Garamond'"))]).catch(() => {});

// Greek-style titles: A becomes Λ (a Cinzel V turned over, so the strokes match) and E becomes a Σ drawn to the same weight
const title = (el, t) => { el.ariaLabel = t; el.innerHTML = t.toUpperCase().replace(/[^\s-]+-?/g, (w) => '<span class="w">' + w.replace(/[AE]/g, (c) => (c === "A" ? '<i class="la">V</i>' : '<svg class="si" viewBox="0 0 56 70"><path d="M2 0H50L52 17H49.5Q47 4 36 3.4H14L34 33 6.5 66H38Q49 65.5 53 50H55.5L52 70H1V68L25.5 35.8 2 2Z"/></svg>')) + "</span>"); };
title($("#front h1"), "Athenæum"); 
const gl = new T.WebGLRenderer({ canvas, antialias: true }); gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
const RATIO = () => Math.min(devicePixelRatio, 2, Math.max(1, Math.sqrt(2.6e6 / (innerWidth * innerHeight)))); // enough sharpness without choking big screens
const cam = new T.PerspectiveCamera(30, 1, 0.05, 300), outside = temple(), inside = hall(); let ante = null, wing = 0; const antes = [];
const pos = new T.Vector3(HOME.x, 2.3, HOME.z), galleries = []; let room = null, stop = 0, open = 0, // in the wings
  at = "front", yaw = 0, pitch = 0.16, busy = false, dirty = true, walk = 0, opened = -1;
const EYE = 2.7, rad = Math.PI / 180, ease = (t) => t * t * (3 - 2 * t), tall = () => innerHeight > innerWidth;

const START = () => { const k = Math.max(1, 1.2 / (innerWidth / innerHeight)); return new T.Vector3(0, 5 + k, 48 * k); }, AIM = () => new T.Vector3(0, tall() ? 2.5 : 2.1, 0);
// while the plaque is open, the artwork is fitted into the space it leaves free
const wide = () => innerWidth > 800, frame = (n, reading = body.classList.contains("reading")) => room.fit(room.stops[n], cam, reading && wide() ? (innerWidth - 430) / innerWidth : 1, reading && !wide() ? 0.4 : 1);
function pose() {
  cam.aspect = innerWidth / innerHeight;
  if (at === "front") { cam.fov = 30; cam.position.copy(START()); cam.lookAt(AIM()); }
  else if (at === "ante") { cam.fov = tall() ? 80 : 60; cam.position.copy(pos); cam.rotation.set(pitch, -yaw, 0, "YXZ"); }
  else if (at === "room") { cam.fov = innerWidth / innerHeight < 0.8 ? 72 : 55; if (!busy) { const s = frame(stop); pos.copy(s.pos); yaw = s.yaw; pitch = s.pitch; } cam.position.copy(pos); cam.rotation.set(pitch, yaw, 0, "YXZ"); }
  else { cam.fov = tall() ? 78 : 64; cam.position.set(Math.sin(yaw) * walk, EYE, -Math.cos(yaw) * walk); cam.rotation.set(pitch, -yaw, 0, "YXZ"); }
  if (at === "room" && open) { const [x, y] = wide() ? [215, 0] : [0, innerHeight * 0.26]; cam.setViewOffset(innerWidth, innerHeight, x * open, y * open, innerWidth, innerHeight); } else cam.clearViewOffset();
  cam.updateProjectionMatrix();
}
const size = () => { gl.setPixelRatio(RATIO()); gl.setSize(innerWidth, innerHeight, false);  if (!busy) pose(); dirty = true; }; addEventListener("resize", size);
const NAMES = { hall: ["The Great Hall", "Outside"], ante: ["", "The Great Hall"], room: ["", ""] };
const state = (s) => { at = s; body.dataset.at = s; dirty = true; const n = NAMES[s]; if (!n) return; title($("#hall h2"), s === "room" ? ROOMS[room.i].title : s === "ante" ? WINGS[wing][0] : n[0]); $("#leave").textContent = n[1] || WINGS[wing][0]; body.classList.toggle("white", s === "room" && room.white); doorButtons(); };
const white = (v) => ($("#white").style.opacity = v);
const run = (ms, fn) => new Promise((ok) => { if (calm) { fn(1); dirty = true; return ok(); } const t0 = performance.now(), step = () => { const t = Math.min(1, (performance.now() - t0) / ms); fn(t); dirty = true; t < 1 ? requestAnimationFrame(step) : ok(); }; step(); });

async function enter() {
  if (busy || at !== "front") return; busy = true; body.dataset.at = "moving"; canvas.style.cursor = "";
  const path = new T.CatmullRomCurve3([START(), new T.Vector3(0, 4.4, 27), new T.Vector3(0, 3.6, 16.5), new T.Vector3(0, 3.5, 11), new T.Vector3(0, 3.5, 7.05)], false, "centripetal"), a = AIM(), b = new T.Vector3(0, 3.5, 0), look = new T.Vector3();
  await run(5200, (t) => { const e = ease(t); cam.fov = 30 + 25 * ease(Math.min(1, t * 1.3)); cam.position.copy(path.getPointAt(e)); look.lerpVectors(a, b, ease(Math.min(1, t * 2))); cam.lookAt(look); cam.updateProjectionMatrix(); white(Math.max(0, (t - 0.88) / 0.12)); });
  at = "hall"; yaw = 0; pitch = 0.5;
  await run(2600, (t) => { const e = ease(t); walk = -6.5 * (1 - e); pitch = 0.5 - 0.34 * e; pose(); white(Math.max(0, 1 - t * 2.5)); });
  walk = 0; state("hall"); busy = false; pose();
}
async function turnTo(deg) { const from = yaw, d = Math.atan2(Math.sin(deg * rad - from), Math.cos(deg * rad - from)), p = pitch; await run(250 + Math.abs(d) * 500, (t) => { const e = ease(t); yaw = from + d * e; pitch = p + (0.12 - p) * e; pose(); }); }
const swing = (d, t) => d.leaves.forEach((l) => (l.rotation.y = l.userData.dir * ease(t) * 1.75));
async function go(i) {
  if (busy || at !== "hall") return; busy = true; hover(-1); const d = inside.doors[i]; opened = i; anteOf(i); await turnTo(d.deg);
  await run(1500, (t) => { walk = 5.2 * ease(t); pose(); }); await run(1400, (t) => swing(d, t));
  await run(1100, (t) => { walk = 5.2 + 4.2 * ease(t); pose(); white(Math.max(0, (t - 0.4) / 0.6)); });
  swing(d, 0); walk = 0; useWing(i); at = "ante"; yaw = 0; pitch = 0.1; await arrive(); state("ante"); busy = false; pose(); readyRooms();
}
async function back() { if (busy) return; busy = true; walk = 0; swing(inside.doors[opened], 0); pitch = 0.16; yaw = inside.doors[opened].deg * rad; at = "hall"; pose(); state("hall"); await run(700, (t) => white(1 - t)); busy = false; }
async function leave() {
  if (busy) return; if (at === "hall") { state("front"); return pose(); }
  if (at === "ante") { busy = true; await run(350, white); busy = false; return back(); }
  if (at === "room") return toAnte();
}

// ---- the wings: an in-between room, then three painting rooms each
const anteOf = (w) => (antes[w] ||= anteroom(ROOMS.slice(w * 3, w * 3 + 3), w));
function useWing(w) { ante = anteOf(w); if (w === wing) return; wing = w; galleries.forEach((g, i) => { if (Math.floor(i / 3) !== w) { g.dispose(); delete galleries[i]; } }); }
async function readyAntes() { for (let w = 0; w < 4; w++) { await new Promise((ok) => setTimeout(ok, 200)); while (busy) await new Promise((ok) => setTimeout(ok, 200)); if (antes[w]) continue; await gl.compileAsync(anteOf(w).scene, cam); } }
async function arrive() { pos.set(HOME.x, 2.3, HOME.z + 1.6); await run(1300, (t) => { pos.z = HOME.z + 1.6 * (1 - ease(t)); pose(); white(1 - Math.min(1, t * 1.6)); }); }
async function toAnte() { const i = room.i; busy = true; closePlaque(); await run(400, white); at = "ante"; open = 0; $("#intro").hidden = true; ante.doors.forEach((d) => swing(d, 0)); yaw = 0; pitch = 0.1; pose(); state("ante"); await arrive(); busy = false; pose(); dirty = true; return i; }
async function goRoom(i) {
  if (busy || at !== "ante") return; busy = true; hover(-1); const d = ante.doors[i], y0 = yaw, p0 = pitch, from = pos.clone(), f = new T.Vector3(d.front[0], 2.1, d.front[1]), end = new T.Vector3(d.inside[0], 2, d.inside[1]);
  await run(1700, (t) => { const e = ease(t); pos.lerpVectors(from, f, e); yaw = y0 + (d.deg * rad - y0) * e; pitch = p0 + (0.1 - p0) * e; pose(); }); await run(1200, (t) => swing(d, t));
  await run(1000, (t) => { pos.lerpVectors(f, end, ease(t)); pose(); white(Math.max(0, (t - 0.4) / 0.6)); }); await openRoom(wing * 3 + i);
}
// Each room is made ready while the visitor is still choosing a door, so walking in doesn't stutter.
function build(i) { const r = ROOMS[i]; if (galleries[i]) return; galleries[i] = gallery(r, i % 3 < 2 ? ROOMS[i + 1] : { title: WINGS[Math.floor(i / 3)][0], wall: "#a0987f" }, Math.floor(i / 3), (t) => { gl.initTexture(t); dirty = true; }); galleries[i].i = i; }
async function readyRooms() {
  const w = wing; for (let i = w * 3; i < w * 3 + 3; ) {
    await new Promise((ok) => setTimeout(ok, 250)); if (at === "front" || at === "hall" || wing !== w) return; if (busy) continue;
    if (!galleries[i]) { build(i); gl.toneMapping = T.ACESFilmicToneMapping; await gl.compileAsync(galleries[i].scene, cam); dirty = true; } i++;
  }
}
async function openRoom(i) {
  busy = true; const r = ROOMS[i]; build(i);
  room = galleries[i]; stop = 0; open = 0; busy = false; at = "room"; pose(); title($("#intro h2"), r.title); $("#intro .when").textContent = r.period; $("#intro .hello").textContent = INTROS[r.slug]; $("#intro").style.background = r.wall; $("#intro").hidden = false; state("room"); caption(); $("#step").focus({ preventScroll: true }); await run(500, (t) => white(1 - t)); dirty = true;
}
const caption = () => { const w = ROOMS[room.i].works, s = stop - 1; $("#which").textContent = stop === 0 ? ROOMS[room.i].period : w[s] ? `${stop} of ${w.length} · ${w[s].title}` : `To ${room.i % 3 < 2 ? ROOMS[room.i + 1].title : WINGS[wing][0].replace("The", "the")}`; $("#closer").textContent = w[s] ? "Look closer" : stop ? "Go through" : "Start"; $("#prev").disabled = stop === 0; $("#fwd").disabled = stop === room.stops.length - 1; };
async function walkTo(n) {
  n = Math.max(0, Math.min(room.stops.length - 1, n)); if (busy || n === stop || !$("#intro").hidden) return; const s = frame(n, body.classList.contains("reading") && !!ROOMS[room.i].works[n - 1]), from = pos.clone(), y0 = yaw, p0 = pitch; busy = true; stop = n; caption(); if (!$("#plaque").hidden) ROOMS[room.i].works[n - 1] ? plaque() : closePlaque();
  await run(Math.min(2400, 900 + from.distanceTo(s.pos) * 110 + Math.abs(s.yaw - y0) * 180), (t) => { const e = ease(t); pos.lerpVectors(from, s.pos, e); yaw = y0 + (s.yaw - y0) * e; pitch = p0 + (s.pitch - p0) * e; pose(); }); busy = false; pose(); dirty = true;
}
function plaque() {
  const w = ROOMS[room.i].works[stop - 1], set = (k, v) => { const e = $(`#plaque .${k}`); e.textContent = v; e.hidden = !v; };
  set("who", w.artist); set("what", w.title); set("when", w.date); set("made", [w.medium, w.size].filter(Boolean).join(", ")); set("where", w.place); set("about", w.text); const a = $("#plaque .credit"); a.textContent = w.credit; a.href = w.page;
  $("#plaque").hidden = false; $("#plaque").scrollTop = 0; body.classList.add("reading"); if (!busy) slide(1);
}
function closePlaque() { if ($("#plaque").hidden) return; $("#plaque").hidden = true; body.classList.remove("reading"); if (at === "room" && !busy) slide(0); else open = 0; }
async function slide(to) { const from = pos.clone(), o = open, p0 = pitch, s = frame(stop); busy = true; await run(450, (t) => { const e = ease(t); pos.lerpVectors(from, s.pos, e); pitch = p0 + (s.pitch - p0) * e; open = o + (to - o) * e; pose(); }); busy = false; pose(); dirty = true; }
async function act() { if (busy) return; const last = stop === room.stops.length - 1; if (stop === 0) return walkTo(1); if (!last) return plaque(); busy = true; const z = pos.z; await run(1100, (t) => { pos.z = z + (room.end + 0.5 - z) * ease(t); pose(); white(Math.max(0, (t - 0.5) * 2)); }); busy = false; room.i % 3 < 2 ? openRoom(room.i + 1) : toAnte(); }
$("#step").onclick = () => { $("#intro").hidden = true; $("#fwd").focus({ preventScroll: true }); }; $("#prev").onclick = () => walkTo(stop - 1); $("#fwd").onclick = () => walkTo(stop + 1); $("#closer").onclick = act; $("#shut").onclick = () => { closePlaque(); $("#closer").focus({ preventScroll: true }); };
let wheelLock = 0; addEventListener("wheel", (e) => { if (at !== "room" || e.target !== canvas || performance.now() < wheelLock) return; const d = e.deltaY + e.deltaX; if (Math.abs(d) < 12) return; wheelLock = performance.now() + 900; walkTo(stop + Math.sign(d)); }, { passive: true });
addEventListener("keydown", (e) => { if (at !== "room") return; if (e.key === "Escape") closePlaque(); const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); walkTo(stop + d); } });
const doorButtons = () => { $("#doors").replaceChildren(...(at === "hall" ? inside.doors : at === "ante" ? ante.doors : []).map((d, i) => { const b = document.createElement("button"), hallNow = at === "hall"; b.textContent = d.name; b.onclick = () => (hallNow ? go(i) : goRoom(i)); if (hallNow) b.onfocus = () => !busy && turnTo(d.deg); return b; })); };

// pointing, dragging, keys
const TEMPLE = new T.Box3(new T.Vector3(-7.7, 0, -13), new T.Vector3(7.7, 11.9, 13)), boxes = (l) => l.map((d) => new T.Box3().setFromObject(d.group)), DOORS = boxes(inside.doors), here = () => (at === "ante" ? ante.doors : inside.doors);
const ray = new T.Raycaster(), pt = new T.Vector2(); let down = null, over = -1;
const hit = (e) => { pt.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2); ray.setFromCamera(pt, cam); if (at === "room") { const h = ray.intersectObjects(room.picks, false)[0]; return !h ? -1 : h.object.userData.door ? room.stops.length - 1 : h.object.userData.art + 1; }
  const list = at === "front" ? [TEMPLE] : at === "ante" ? ante.boxes : DOORS, p = new T.Vector3(); let best = -1, near = 1e9; list.forEach((b, i) => { if (ray.ray.intersectBox(b, p) && p.distanceTo(cam.position) < near) { near = p.distanceTo(cam.position); best = i; } }); return best; };
const look = () => at === "hall" || at === "ante"; // rooms you can turn around in
const hover = (i) => { if (i === over) return; if (over >= 0 && look() && !busy) swing(here()[over], 0); over = i; if (i >= 0 && look() && !busy) swing(here()[i], 0.18); canvas.style.cursor = i >= 0 ? "pointer" : look() ? "grab" : ""; dirty = true; };
canvas.onpointerdown = (e) => { down = { x: e.clientX, y: e.clientY, yaw, pitch, moved: false }; canvas.setPointerCapture(e.pointerId); };
canvas.onpointermove = (e) => { if (busy) return; if (down && look()) { const dx = e.clientX - down.x, dy = e.clientY - down.y; if (Math.hypot(dx, dy) > 6) down.moved = true; if (down.moved) { const k = (cam.fov * rad) / innerHeight; yaw = down.yaw - dx * k; pitch = Math.max(-0.5, Math.min(1.5, down.pitch + dy * k)); pose(); dirty = true; canvas.style.cursor = "grabbing"; } } else if (e.pointerType === "mouse") hover(hit(e)); };
canvas.onpointerup = (e) => { const d = down; down = null; if (!d || d.moved || busy) return;
  if (at === "room") { const dx = e.clientX - d.x; if (Math.abs(dx) > 45) return walkTo(stop + (dx < 0 ? 1 : -1)); if (!$("#intro").hidden) return; const i = hit(e); return i < 0 ? 0 : i === stop ? act() : walkTo(i); }
  const i = hit(e); if (i >= 0) { hover(-1); at === "front" ? enter() : at === "ante" ? goRoom(i) : go(i); } }; canvas.onpointercancel = () => (down = null);
addEventListener("keydown", (e) => { if (busy || !look()) return; const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!k) return; e.preventDefault(); yaw += k[0] * 0.12; pitch = Math.max(-0.5, Math.min(1.5, pitch + k[1] * 0.1)); pose(); dirty = true; });
$("#enter").onclick = enter; $("#leave").onclick = leave; 
// Nothing but the doors moves, so each scene's shadows are drawn once and kept.
const suns = [outside, inside.scene].map((s) => s.children.find((o) => o.isDirectionalLight)); suns.forEach((l) => { l.shadow.autoUpdate = false; l.shadow.needsUpdate = true; });
gl.toneMappingExposure = 1.05;
const draw = () => { gl.toneMapping = at === "room" ? T.ACESFilmicToneMapping : T.NoToneMapping; gl.render({ front: outside, ante: ante?.scene, room: room?.scene }[at] || inside.scene, cam); };
const loop = () => { if (dirty) { dirty = false; draw(); } requestAnimationFrame(loop); };
size(); at = "hall"; pose(); draw(); at = "front"; pose(); draw(); dirty = false; // warm both scenes up before anyone clicks
 body.classList.add("ready"); requestAnimationFrame(loop); readyAntes();
if (["localhost", "127.0.0.1"].includes(location.hostname)) window.mock = { time: () => { const g = gl.getContext(), px = new Uint8Array(4), out = []; for (let i = 0; i < 12; i++) { const t = performance.now(); draw(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); out.push(+(performance.now() - t).toFixed(1)); } return out; }, goRoom, openRoom, walkTo, act, toAnte, get room() { return room; }, ante: (w = 0) => { useWing(w); pos.set(HOME.x, 2.3, HOME.z); yaw = 0; pitch = 0.1; opened = w; at = "ante"; white(0); pose(); state("ante"); draw(); }, enter, go, back, leave, look: (y, p) => { yaw = y * rad; pitch = p; pose(); draw(); }, jump: () => { walk = 0; yaw = 0; pitch = 0.16; at = "hall"; pose(); state("hall"); draw(); }, see: (x, y, z, a, b, c, f = 55) => { cam.fov = f; cam.position.set(x, y, z); cam.lookAt(a, b, c); cam.updateProjectionMatrix(); draw(); }, get s() { return { at, yaw, pitch, busy, walk, info: gl.info.render }; } };
