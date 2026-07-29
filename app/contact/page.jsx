import ContactPage from '../../src/components/ContactPage';

export const metadata = {
  title: 'Contact Studio Blindfold | Start a Brand Identity Design Project',
  description:
    'Contact Studio Blindfold for brand identity design, logo systems, websites, app design, motion graphics, and launch assets for startups and digital businesses.',
  alternates: {
    canonical: 'https://studioblindfold.com/contact',
  },
};

export default function Page(props) {
  return <ContactPage {...props} />;
}
