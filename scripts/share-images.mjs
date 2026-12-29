// Makes the preview images shown when a link is shared (WhatsApp, LinkedIn, Facebook…),
// plus the logo file used in the business details for search engines.
// Run `npm run share-images` after adding or replacing a project.
// Video projects don't need one: they use a still frame from the video.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { websitesData } from '../src/data/websitesData.js';
import { brandingData } from '../src/data/brandingData.js';
import { bookCoversData } from '../src/data/bookCoversData.js';

const WIDTH = 1200;
const HEIGHT = 630;
const BACKGROUND = '#0a0a0a';
const PARALLEL = 4;

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
const shareDir = path.join(publicDir, 'assets', 'share');
const projectsDir = path.join(shareDir, 'projects');
const read = (url) => fs.readFileSync(path.join(publicDir, url));

fs.mkdirSync(projectsDir, { recursive: true });

// White logo on the site's dark background.
const logo = read('/assets/real/logo.svg');
const logoCard = async (width, height, logoWidth) =>
  sharp({ create: { width, height, channels: 3, background: BACKGROUND } }).composite([
    { input: await sharp(logo, { density: 300 }).resize({ width: logoWidth }).png().toBuffer() },
  ]);
await (await logoCard(WIDTH, HEIGHT, 720)).jpeg({ quality: 88 }).toFile(path.join(shareDir, 'studio-blindfold.jpg'));
await (await logoCard(600, 600, 460)).png().toFile(path.join(shareDir, 'logo.png'));

// Websites: the top of the finished design. Everything else: the project's cover image.
const jobs = [
  ...websitesData.map((project) => ({
    slug: project.slug,
    url: typeof project.projectImage === 'string' ? project.projectImage : project.projectImage.V1,
    position: 'top',
  })),
  ...[...brandingData, ...bookCoversData].map(({ slug, thumbnail }) => ({ slug, url: thumbnail, position: 'centre' })),
];
const used = new Set(jobs.map(({ slug }) => `${slug}.jpg`));

await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    while (jobs.length) {
      const { slug, url, position } = jobs.shift();
      const input = read(url);
      const { width, height } = await sharp(input).metadata();
      // A tall book cover is shown whole; anything else fills the frame.
      const fit = position === 'centre' && height > width ? 'contain' : 'cover';
      const output = await sharp(input)
        .resize({ width: WIDTH, height: HEIGHT, fit, position, background: BACKGROUND })
        .flatten({ background: BACKGROUND })
        .jpeg({ quality: 82, mozjpeg: true })
        .toBuffer();
      fs.writeFileSync(path.join(projectsDir, `${slug}.jpg`), output);
    }
  })
);

// Remove images of projects that no longer exist.
for (const name of fs.readdirSync(projectsDir)) {
  if (!used.has(name)) fs.rmSync(path.join(projectsDir, name));
}
console.log(`${used.size} project sharing images ready.`);
