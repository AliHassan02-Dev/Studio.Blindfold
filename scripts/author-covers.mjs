// Cuts the front covers used on the /authors page out of the book cover artwork,
// plus the open jacket and the image shown when the page is shared.
// Run `npm run author-covers` after replacing the artwork of a book on that page.
// Originals are never changed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { bookCoversData } from '../src/data/bookCoversData.js';
import { AUTHOR_COVERS, COVER_WIDTHS, JACKET, JACKET_WIDTHS } from '../src/data/authorsData.js';

const PARALLEL = 4;
const QUALITY = 82;

// Where the front cover sits in the artwork. Nearly every presentation uses the same layout.
const FRONT = { left: 1462, top: 2280, width: 1142, height: 1706 };
const FRONT_EXCEPTIONS = {
  'a-cold-journey-home': { left: 1482, top: 1972, width: 1276, height: 1878 },
  'animus-triology': { left: 1476, top: 2298, width: 1100, height: 1660 },
  'echoes-of-imagination': { left: 1644, top: 2360, width: 950, height: 1404 },
};
const OPEN_JACKET = { left: 243, top: 2280, width: 2361, height: 1706 };

const SHARE = { width: 1200, height: 630, background: '#000000' };
const SHARE_COVERS = ['the-extraordinary-escape', 'human-edge-in-the-ai', 'animus-triology', 'lover-girl'];

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const outDir = path.join(publicDir, 'assets', 'authors');
fs.mkdirSync(outDir, { recursive: true });

const artwork = (slug) => {
  const project = bookCoversData.find((book) => book.slug === slug);
  if (!project) throw new Error(`No book called "${slug}" in bookCoversData.js`);
  return fs.readFileSync(path.join(publicDir, project.projectImage.V1));
};
const front = (slug) => sharp(artwork(slug)).extract(FRONT_EXCEPTIONS[slug] ?? FRONT);

const jobs = [
  ...Object.keys(AUTHOR_COVERS).map((slug) => async () => {
    const cover = await front(slug).toBuffer();
    for (const width of COVER_WIDTHS) {
      // Every cover gets the same 2:3 shape so they line up on the page.
      await sharp(cover)
        .resize({ width, height: Math.round(width * 1.5), fit: 'cover' })
        .webp({ quality: QUALITY, smartSubsample: true })
        .toFile(path.join(outDir, `${slug}-${width}.webp`));
    }
  }),
  async () => {
    const jacket = await sharp(artwork(JACKET.slug)).extract(OPEN_JACKET).toBuffer();
    for (const width of JACKET_WIDTHS) {
      await sharp(jacket)
        .resize({ width })
        .webp({ quality: QUALITY, smartSubsample: true })
        .toFile(path.join(outDir, `jacket-${width}.webp`));
    }
  },
  async () => {
    const width = 270;
    const height = 405;
    const gap = 24;
    const top = Math.round((SHARE.height - height) / 2);
    const covers = await Promise.all(
      SHARE_COVERS.map((slug) => front(slug).resize({ width, height, fit: 'cover' }).toBuffer())
    );
    await sharp({ create: { width: SHARE.width, height: SHARE.height, channels: 3, background: SHARE.background } })
      .composite(covers.map((input, i) => ({ input, left: gap + i * (width + gap), top })))
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(path.join(publicDir, 'assets', 'share', 'authors.jpg'));
  },
];

await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    while (jobs.length) await jobs.shift()();
  })
);
console.log(`${Object.keys(AUTHOR_COVERS).length} covers ready for the authors page.`);
