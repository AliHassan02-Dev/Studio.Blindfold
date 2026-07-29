import AboutPage from '../../src/components/AboutPage';

export const metadata = {
  title: 'About Studio Blindfold | Brand Identity Design Agency',
  description:
    'Learn about Studio Blindfold, a brand identity design agency creating visual identity systems, websites, app design, motion, and launch assets for startups and digital businesses.',
  alternates: {
    canonical: '/about',
  },
};

export default function Page(props) {
  return <AboutPage {...props} />;
}
