// Cuts the pictures for the services on the homepage out of the project artwork.
// Run `npm run service-images` after changing SERVICE_IMAGES below. Originals are never changed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const QUALITY = 78;
const brand = 'assets/Projects/Branding-Logos/Presentation';
const book = 'assets/Projects/Book Cover/Presentation';
const web = 'assets/Projects/Websites';

// `cut` is [left, top, width, height] in the artwork; without it the picture keeps its full height up to `tall`
const SERVICE_IMAGES = {
  'blue-salon': { from: `${brand}/Blue Salon.webp`, cut: [0, 0.5545, 1, 0.0775], width: 1200 },
  charritos: { from: `${brand}/Charriatos.webp`, cut: [0.1, 0.587, 0.9, 0.413], width: 640 },
  thlevene: { from: `${brand}/Thlevene.webp`, cut: [0.367, 0.823, 0.633, 0.177], width: 640 },
  'tonal-balance': { from: `${web}/Design Only/TONAL BALANCE.webp`, width: 900, tall: 2.6 },
  'merchandise-me': { from: `${web}/Design Only/MERCHANDISE ME-02.webp`, width: 600, tall: 3.4 },
  mexsabor: { from: `${web}/After/MexSabor(after).png`, width: 640, tall: 2.7 },
  'the-extraordinary-escape': { from: `${book}/The Extraordinary Escape.webp`, cut: [0.09, 0.075, 0.82, 0.385], width: 1200 },
  'lover-girl': { from: `${book}/Lover Girl.webp`, cut: [0.13, 0.085, 0.7, 0.37], width: 640 },
  'human-edge-in-the-ai': { from: `${book}/The Human Edsge In Ai.webp`, cut: [0.13, 0.085, 0.7, 0.37], width: 640 },
};

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const outDir = path.join(publicDir, 'assets', 'home', 'services');
fs.mkdirSync(outDir, { recursive: true });

for (const [name, { from, cut, width, tall }] of Object.entries(SERVICE_IMAGES)) {
  const source = sharp(fs.readFileSync(path.join(publicDir, from)), { limitInputPixels: false });
  const size = await source.metadata();
  const [left, top, w, h] = cut ?? [0, 0, 1, Math.min(1, (size.width * tall) / size.height)];
  const area = { left: Math.round(left * size.width), top: Math.round(top * size.height) };
  area.width = Math.min(size.width - area.left, Math.round(w * size.width));
  area.height = Math.min(size.height - area.top, Math.round(h * size.height));
  const { size: bytes, width: outWidth, height } = await source.extract(area).resize({ width }).webp({ quality: QUALITY, smartSubsample: true }).toFile(path.join(outDir, `${name}.webp`));
  console.log(`${name}: ${outWidth}x${height}, ${Math.round(bytes / 1024)} KB`);
}
