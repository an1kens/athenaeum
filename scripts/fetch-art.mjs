// Downloads the gallery's artworks from Wikimedia Commons into public/art/<id>.jpg
// and writes src/lib/gallery/credits.json. Usage: node scripts/fetch-art.mjs [--force] [id ...]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const works = JSON.parse(fs.readFileSync(path.join(root, "src/lib/gallery/works.json"), "utf8"));
const creditsPath = path.join(root, "src/lib/gallery/credits.json");
const credits = fs.existsSync(creditsPath) ? JSON.parse(fs.readFileSync(creditsPath, "utf8")) : {};
const outDir = path.join(root, "public/art");
const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));
const UA = { "User-Agent": "AthenaeumGallery/1.0 (personal art-history site; image fetch script)" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (s = "") => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

async function api(params) {
  const url = "https://commons.wikimedia.org/w/api.php?" + new URLSearchParams({ action: "query", format: "json", origin: "*", ...params });
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, { headers: UA });
    if (r.ok) return r.json();
    await sleep(3000 * (i + 1));
  }
  throw new Error("API failed");
}

async function candidates(q) {
  const common = { prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: "1600" };
  const data = q.startsWith("File:")
    ? await api({ titles: q, ...common })
    : await api({ generator: "search", gsrnamespace: "6", gsrsearch: q, gsrlimit: "6", ...common });
  const pages = Object.values(data.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  return pages
    .map((p) => ({ title: p.title, info: p.imageinfo?.[0] }))
    .filter((c) => c.info && /jpeg|png|tiff/.test(c.info.mime) && c.info.width >= 700);
}

async function download(url, file) {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: UA });
    if (r.ok) {
      fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
      return true;
    }
    if (r.status !== 429) return false;
    await sleep(5000 * (i + 1));
  }
  return false;
}

for (const w of works) {
  if (only.length && !only.includes(w.id)) continue;
  const out = path.join(outDir, `${w.id}.jpg`);
  if (!force && fs.existsSync(out) && credits[w.id]) continue;
  let done = false;
  for (const c of await candidates(w.q)) {
    const tmp = path.join(outDir, `.${w.id}.tmp`);
    const url = c.info.thumburl || c.info.url;
    if (!(await download(url, tmp))) { await sleep(1500); continue; }
    execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "82", "-Z", "1600", tmp, "--out", out], { stdio: "ignore" });
    fs.unlinkSync(tmp);
    const dims = execFileSync("sips", ["-g", "pixelWidth", "-g", "pixelHeight", out]).toString();
    const width = +dims.match(/pixelWidth: (\d+)/)[1];
    const height = +dims.match(/pixelHeight: (\d+)/)[1];
    const m = c.info.extmetadata ?? {};
    credits[w.id] = {
      file: c.title,
      page: c.info.descriptionurl,
      author: strip(m.Artist?.value) || w.artist,
      license: strip(m.LicenseShortName?.value) || "See file page",
      width,
      height,
    };
    console.log(`ok   ${w.id.padEnd(24)} ${width}x${height}  ${c.title}`);
    done = true;
    break;
  }
  if (!done) console.log(`FAIL ${w.id}  (${w.q})`);
  fs.writeFileSync(creditsPath, JSON.stringify(credits, null, 2) + "\n");
  await sleep(1500);
}
