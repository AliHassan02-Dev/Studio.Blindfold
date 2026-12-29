import LogosPage from '../../../src/components/LogosPage';
import { pageMetadata } from '../../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Logo Design & Brand Identity Systems Portfolio | Studio Blindfold',
  description:
    'Discover the complete corporate design archive of Studio Blindfold. Handcrafted logos and comprehensive branding packages that help startups stand out in competitive global markets.',
  path: '/work/logos-brandings',
});

export default function Page() {
  return <LogosPage />;
}
