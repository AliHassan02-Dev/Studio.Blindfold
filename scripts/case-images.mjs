// Cuts the pictures for the case studies and the websites page out of the project artwork.
// Run `npm run case-images` after changing CASE_IMAGES below. Originals are never changed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const QUALITY = 78;
const web = 'assets/Projects/Websites/After';
const book = 'assets/Projects/Book Cover/Presentation';
const brand = 'assets/Projects/Branding-Logos';
const design = 'assets/Projects/Websites/Design Only';

// `cuts` are [left, top, width, height] in pixels of the artwork. Several cuts are stacked into one picture.
const CASE_IMAGES = {
  'jessica-site': { from: `${web}/Jessica(after).png`, cuts: [[0, 0, 2880, 4330], [0, 6080, 2880, 3560]], width: 1400 },
  'jessica-photos': { from: `${web}/Jessica(after).png`, cuts: [[380, 1560, 2120, 2100]], width: 1200 },
  'amidst-dreams-1': { from: `${book}/Amidst Dreams V3.webp`, cuts: [[1005, 0, 915, 1372]], width: 800 },
  'amidst-dreams-2': { from: `${book}/Amidst Dreams V2.webp`, cuts: [[2720, 0, 2600, 3730]], width: 800 },
  'amidst-dreams-3': { from: `${book}/Amidst Dreams V1.webp`, cuts: [[0, 0, 1920, 2900]], width: 800 },
  'heirs-of-sarah-1': { from: `${book}/The Heirs Of Sarah.webp`, cuts: [[1450, 2275, 1155, 1715]], width: 800 },
  'heirs-of-sarah-2': { from: `${book}/The Heirs Of Sarah V2.webp`, cuts: [[1450, 2275, 1155, 1715]], width: 800 },
  'loopy-site': { from: `${web}/Loopy(after).png`, cuts: [[0, 0, 1366, 3500]], width: 1366 },
  'loopy-sheep': { from: `${web}/Loopy(after).png`, cuts: [[290, 105, 790, 470]], width: 1000 },
  'loopy-maker': { from: `${web}/Loopy(after).png`, cuts: [[50, 585, 365, 365]], width: 800 },
  'loopy-hats': { from: `${web}/Loopy(after).png`, cuts: [[690, 1500, 565, 480]], width: 800 },
  // Whole websites, without their footers
  'blue-oceans-site': { from: `${web}/BlueOceans(after).png`, cuts: [[0, 0, 2880, 9800]], width: 1000 },
  '9tofit-site': { from: `${web}/9toFit(After).png`, cuts: [[0, 0, 2880, 7600]], width: 1000 },
  'mexsabor-site': { from: `${web}/MexSabor(after).png`, cuts: [[0, 0, 1366, 3250]], width: 1000 },
  'merchandise-me-site': { from: `${design}/MERCHANDISE ME-02.webp`, cuts: [[0, 0, 1920, 6400]], width: 1000 },
  'tonal-balance-site': { from: `${design}/TONAL BALANCE.webp`, cuts: [[0, 0, 1440, 3500]], width: 1000 },
  'zetara-stationery': { from: `${brand}/Thumbnails/Zetara-Finance.webp`, cuts: [[0, 0, 2400, 1500]], width: 1800 },
  'zetara-white': { from: `${brand}/Presentation/Zetara Finance.webp`, cuts: [[440, 380, 1204, 640]], width: 1200 },
  'zetara-blue': { from: `${brand}/Presentation/Zetara Finance.webp`, cuts: [[0, 4400, 1188, 860]], width: 1200 },
  'zetara-yellow': { from: `${brand}/Presentation/Zetara Finance.webp`, cuts: [[1194, 4400, 890, 860]], width: 900 },
};

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const outDir = path.join(publicDir, 'assets', 'cases');
fs.mkdirSync(outDir, { recursive: true });

for (const [name, { from, cuts, width }] of Object.entries(CASE_IMAGES)) {
  const original = fs.readFileSync(path.join(publicDir, from));
  const parts = await Promise.all(cuts.map(async ([left, top, w, h]) => {
    const { data, info } = await sharp(original, { limitInputPixels: false })
      .extract({ left, top, width: w, height: h })
      .resize({ width })
      .png()
      .toBuffer({ resolveWithObject: true });
    return { input: data, height: info.height };
  }));
  const height = parts.reduce((sum, part) => sum + part.height, 0);
  let top = 0;
  const stack = parts.map((part) => { const at = { input: part.input, left: 0, top }; top += part.height; return at; });
  const { size } = await sharp({ create: { width, height, channels: 3, background: '#000' } })
    .composite(stack)
    .webp({ quality: QUALITY, smartSubsample: true })
    .toFile(path.join(outDir, `${name}.webp`));
  console.log(`${name}: ${width}x${height}, ${Math.round(size / 1024)} KB`);
}
