// Makes a small copy of every logo, website and book picture for the wall on the About page,
// and notes the shape of the book pictures so the page doesn't jump while they load.
// Run `npm run small-images` after adding a project. Originals are never changed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { bookCoversData } from '../src/data/bookCoversData.js';
import { brandingData } from '../src/data/brandingData.js';
import { websitesData } from '../src/data/websitesData.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'assets', 'small');
fs.mkdirSync(outDir, { recursive: true });

const shapes = {};
let total = 0;
for (const { slug, thumbnail } of [...brandingData, ...websitesData, ...bookCoversData]) {
  const original = fs.readFileSync(path.join(root, 'public', thumbnail));
  const { width, height } = await sharp(original).metadata();
  shapes[slug] = [width, height];
  const { size } = await sharp(original).resize(360, 270, { fit: 'cover' }).webp({ quality: 72 }).toFile(path.join(outDir, `${slug}.webp`));
  total += size;
}
fs.writeFileSync(path.join(root, 'src', 'data', 'pictureShapes.json'), `${JSON.stringify(shapes, null, 2)}\n`);
console.log(`${Object.keys(shapes).length} pictures, ${Math.round(total / 1024)} KB together`);
