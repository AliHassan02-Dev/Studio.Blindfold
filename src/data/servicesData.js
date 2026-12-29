import { bookCoversData } from './bookCoversData';
import { brandingData } from './brandingData';
import { videoAnimationsData } from './videoAnimationsData';
import { websitesData } from './websitesData';

const image = (name) => `/assets/home/services/${name}.webp`;

// The services on the homepage. `pills` fall into the section above them; `work` is one large picture and two small ones.
// A `page` is a whole web page that scrolls by itself, a `video` plays the seconds between `from` and `to`.
// Pictures are cut by `npm run service-images`.
export const servicesData = [
  {
    key: 'brand',
    name: 'Branding',
    text: 'We design the logo first, then the colors, type and packaging that carry it everywhere you show up.',
    href: '/work/logos-brandings',
    count: brandingData.length,
    unit: 'brands',
    pills: ['Strategy & Analysis', 'Brand Identity', 'Logo Design', 'Corporate Design', 'Ai Graphics', 'Marketing'],
    work: [
      { slug: 'blue-salon-branding', image: image('blue-salon'), alt: 'Blue Salon billboard on a street' },
      { slug: 'charriatos-branding', image: image('charritos'), alt: 'Charritos bottles' },
      { slug: 'thlevene-branding', image: image('thlevene'), alt: 'Thlevene packaging' },
    ],
  },
  {
    key: 'digital',
    name: 'Web & apps',
    text: 'Websites and apps with a face of their own, designed around your customer and built by the same team.',
    href: '/work/websites',
    count: websitesData.length,
    unit: 'websites',
    pills: ['Web Design', 'Web Development', 'App Design', 'App Development', 'Web 3'],
    work: [
      { slug: 'tonal-balance', page: image('tonal-balance'), alt: 'Tonal Balance website' },
      { slug: 'merchandise-me', page: image('merchandise-me'), alt: 'Merchandise Me website' },
      { slug: 'mexsabor', page: image('mexsabor'), alt: 'MexSabor website' },
    ],
  },
  {
    key: 'motion',
    name: 'Video & motion',
    text: 'Trailers, product videos, explainers and logos that move, animated in 2D and 3D.',
    href: '/work/video-animations',
    count: videoAnimationsData.length,
    unit: 'videos',
    pills: ['2D Graphics & Animation', '3D Graphics & Animation', 'Book Trailers', 'Product Videos', 'Logo Animation'],
    work: [
      { slug: 'sum-it-up', video: { from: 5, to: 13, still: 12 }, alt: 'Sum It Up promotion video' },
      { slug: 'vipers', video: { from: 0.4, to: 6, still: 5 }, alt: 'Vipers logo animation' },
      { slug: 'shoe-cookie', video: { from: 2, to: 9, still: 4 }, alt: 'Shoe Cookie book trailer' },
    ].map((piece) => ({ ...piece, project: videoAnimationsData.find((project) => project.slug === piece.slug) })),
  },
  {
    key: 'books',
    name: 'Books',
    text: 'Covers, illustrations and layouts that make people pick the book up, and help with publishing it.',
    href: '/work/book-covers',
    count: bookCoversData.length,
    unit: 'books',
    pills: ['Book Design', 'Book Illustrations', 'Publishing'],
    work: [
      { slug: 'the-extraordinary-escape', image: image('the-extraordinary-escape'), alt: 'The Extraordinary Escape book cover' },
      { slug: 'lover-girl', image: image('lover-girl'), alt: 'Lover Girl book cover' },
      { slug: 'human-edge-in-the-ai', image: image('human-edge-in-the-ai'), alt: 'Human Edge in the AI book cover' },
    ],
  },
];
