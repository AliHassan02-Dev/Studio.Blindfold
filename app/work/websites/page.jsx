import WebsitesPage from '../../../src/components/WebsitesPage';

export const metadata = {
  title: 'Web Design & Development Portfolio | Studio Blindfold — Custom Websites for Startups',
  description:
    "Explore Studio Blindfold's web design and development portfolio. We build custom, conversion-focused websites for startups and tech companies across Silicon Valley, New York, Los Angeles, and Canada.",
  alternates: {
    canonical: 'https://studioblindfold.com/work/websites',
  },
};

export default function Page(props) {
  return <WebsitesPage {...props} />;
}
