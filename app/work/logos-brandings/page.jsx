import LogosPage from '../../../src/components/LogosPage';

export const metadata = {
  title: 'Logo Design & Brand Identity Systems Portfolio | Studio Blindfold',
  description:
    'Discover the complete corporate design archive of Studio Blindfold. Handcrafted logos and comprehensive branding packages that help startups stand out in competitive global markets.',
  alternates: {
    canonical: 'https://studioblindfold.com/work/logos-brandings',
  },
};

export default function Page(props) {
  return <LogosPage {...props} />;
}
