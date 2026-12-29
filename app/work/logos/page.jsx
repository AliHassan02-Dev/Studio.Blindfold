import LogosPage from '../../../src/components/LogosPage';
import { pageMetadata } from '../../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Logo Design & Brand Identity Portfolio | Studio Blindfold',
  description:
    "Explore Studio Blindfold's premium logo design and visual brand identity systems. Bespoke designs crafted for high-growth tech startups and SaaS companies worldwide.",
  // Shows the same work as /work/logos-brandings, so search engines are sent there.
  path: '/work/logos-brandings',
});

export default function Page() {
  return <LogosPage />;
}
