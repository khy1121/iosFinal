// Rasterizes assets/icon.svg into the PNG icons the PWA manifest needs.
import sharp from "sharp";
import { readFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const src = readFileSync(resolve(root, "assets/icon.svg"));
const pub = resolve(root, "public");
mkdirSync(pub, { recursive: true });

const bg = "#0ea5e9";

const tasks = [
  // Standard "any" icons (transparent ok).
  { name: "pwa-192x192.png", size: 192 },
  { name: "pwa-512x512.png", size: 512 },
  // Apple touch icon: opaque background, slightly inset.
  { name: "apple-touch-icon.png", size: 180, flatten: true },
  // Favicon.
  { name: "favicon-32x32.png", size: 32 },
];

for (const t of tasks) {
  let img = sharp(src).resize(t.size, t.size, { fit: "contain" });
  if (t.flatten) img = img.flatten({ background: bg });
  await img.png().toFile(resolve(pub, t.name));
  console.log("wrote", t.name);
}

// Maskable icon: icon centered within ~80% safe zone on solid bg.
const inner = Math.round(512 * 0.78);
const resized = await sharp(src).resize(inner, inner).png().toBuffer();
await sharp({
  create: {
    width: 512,
    height: 512,
    channels: 4,
    background: bg,
  },
})
  .composite([{ input: resized, gravity: "center" }])
  .png()
  .toFile(resolve(pub, "maskable-512x512.png"));
console.log("wrote maskable-512x512.png");
