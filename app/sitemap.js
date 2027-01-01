import { guides, guidePath } from '../src/data/guides';
import { projectsData } from '../src/data/projectsData';
import { servicePages, servicePath } from '../src/data/servicePages';
import { SITE_URL } from '../src/utils/seo';

const PAGES = [
  '/',
  '/about',
  '/contact',
  '/authors',
  '/services',
  '/guides',
  ...guides.map(g => guidePath(g.slug)),
  ...servicePages.map(({ slug }) => servicePath(slug)),
  '/work/websites',
  '/work/book-covers',
  '/work/video-animations',
  '/work/logos-brandings',
];

// Builds /sitemap.xml. New projects are added on their own.
export default function sitemap() {
  return [...PAGES, ...projectsData.map(({ slug }) => `/project/${slug}`)].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
