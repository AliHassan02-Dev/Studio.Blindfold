import LogosPage from '../../../src/components/LogosPage';

export const metadata = {
  title: 'Brand Identity & Visual Design Portfolio | Studio Blindfold',
  description:
    'Bespoke corporate branding and brand identity design services by Studio Blindfold. We construct iconic visual systems, brand strategy, guidelines, and assets for tech leaders.',
  alternates: {
    canonical: 'https://studioblindfold.com/work/brandings',
  },
};

export default function Page(props) {
  return <LogosPage {...props} />;
}
