import LogosPage from '../../../src/components/LogosPage';
import { pageMetadata } from '../../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Brand Identity & Visual Design Portfolio | Studio Blindfold',
  description:
    'Bespoke corporate branding and brand identity design services by Studio Blindfold. We construct iconic visual systems, brand strategy, guidelines, and assets for tech leaders.',
  // Shows the same work as /work/logos-brandings, so search engines are sent there.
  path: '/work/logos-brandings',
});

export default function Page() {
  return <LogosPage />;
}
