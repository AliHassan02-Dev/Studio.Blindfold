// Makes lighter WebP copies of the portfolio images and lists them in
// src/data/optimizedImages.json. Originals are never changed.
// Run `npm run optimize-images` after adding or replacing a portfolio image.
// (sharp is installed together with Next.js.)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const WIDTHS = [1100, 2000]; // phones and cards, then large screens
const QUALITY = 82;
const MAX_WEBP_HEIGHT = 16383;
const PARALLEL = 4;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'src', 'data');
const publicDir = path.join(root, 'public');
const manifestPath = path.join(dataDir, 'optimizedImages.json');

const outputUrl = (url, width) => {
  const name = url
    .replace(/^\/assets\//, '')
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-z0-9/]+/gi, '-')
    .replace(/-+(?=\/|$)/g, '')
    .toLowerCase();
  return `/assets/optimized/${name}-${width}.webp`;
};

async function optimize(url) {
  const inputPath = path.join(publicDir, url);
  const input = fs.readFileSync(inputPath);
  const { width, height } = await sharp(input).metadata();
  const variants = [];
  // Large screens get the original when a copy wouldn't be clearly lighter.
  const useOriginal = () => {
    if (variants.length) variants.push({ src: url, width, bytes: input.length });
  };

  for (const target of WIDTHS) {
    const outWidth = Math.min(target, width);
    if (variants.some((variant) => variant.width === outWidth)) continue;
    if ((height * outWidth) / width > MAX_WEBP_HEIGHT) continue;

    // Already a WebP of this size: compressing it again would only cost quality.
    if (outWidth === width && url.endsWith('.webp')) {
      useOriginal();
      continue;
    }

    const src = outputUrl(url, outWidth);
    const outPath = path.join(publicDir, src);
    const isFresh =
      fs.existsSync(outPath) && fs.statSync(outPath).mtimeMs > fs.statSync(inputPath).mtimeMs;
    const output = isFresh
      ? fs.readFileSync(outPath)
      : await sharp(input)
          .resize({ width: outWidth })
          .webp({ quality: QUALITY, smartSubsample: true })
          .toBuffer();

    if (output.length > input.length * 0.85) {
      useOriginal();
      continue;
    }
    if (!isFresh) {
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, output);
    }
    variants.push({ src, width: outWidth, bytes: output.length });
  }

  return { url, width, inputBytes: input.length, variants };
}

const sources = new Set();
for (const file of fs.readdirSync(dataDir).filter((name) => name.endsWith('.js'))) {
  const text = fs.readFileSync(path.join(dataDir, file), 'utf8');
  for (const [, url] of text.matchAll(/"(\/assets\/[^"]+\.(?:png|jpe?g|webp))"/gi)) sources.add(url);
}

const queue = [...sources];
const results = [];
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    while (queue.length) results.push(await optimize(queue.shift()));
  })
);

const optimized = results
  .filter((result) => result.variants.length)
  .sort((a, b) => (a.url < b.url ? -1 : 1));
const manifest = Object.fromEntries(
  optimized.map(({ url, width, variants }) => [
    url,
    { width, variants: variants.map(({ src, width: w }) => ({ src, width: w })) },
  ])
);
// Remove copies that are no longer used.
const used = new Set(optimized.flatMap(({ variants }) => variants.map(({ src }) => path.join(publicDir, src))));
const optimizedDir = path.join(publicDir, 'assets', 'optimized');
for (const entry of fs.readdirSync(optimizedDir, { recursive: true, withFileTypes: true })) {
  const file = path.join(entry.parentPath, entry.name);
  if (entry.isFile() && !used.has(file)) fs.rmSync(file);
}

fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

const mb = (bytes) => (bytes / 1048576).toFixed(1);
const total = (pick) => optimized.reduce((sum, result) => sum + pick(result), 0);
console.log(`${optimized.length} of ${sources.size} images optimised.`);
console.log(
  `${mb(total((r) => r.inputBytes))} MB of originals -> ${mb(total((r) => r.variants[0].bytes))} MB for phones, ` +
    `${mb(total((r) => r.variants.at(-1).bytes))} MB for large screens.`
);
