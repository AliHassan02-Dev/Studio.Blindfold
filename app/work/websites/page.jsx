import WebsitesPage from '../../../src/components/WebsitesPage';
import { pageMetadata } from '../../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Web Design & Development Portfolio | Studio Blindfold — Custom Websites for Startups',
  description:
    "Explore Studio Blindfold's web design and development portfolio. We build custom, conversion-focused websites for startups and tech companies worldwide.",
  path: '/work/websites',
});

export default function Page() {
  return <WebsitesPage />;
}
