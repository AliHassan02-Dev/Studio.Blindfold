import LogosPage from '../../../src/components/LogosPage';

export const metadata = {
  title: 'Logo Design & Brand Identity Portfolio | Studio Blindfold',
  description:
    "Explore Studio Blindfold's premium logo design and visual brand identity systems. Bespoke designs crafted for high-growth tech startups and SaaS companies in Silicon Valley, NY, LA, and Canada.",
  alternates: {
    canonical: 'https://studioblindfold.com/work/logos',
  },
};

export default function Page(props) {
  return <LogosPage {...props} />;
}
