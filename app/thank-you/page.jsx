import ThankYouPage from '../../src/components/ThankYouPage';

export const metadata = {
  title: 'Thank You | Studio Blindfold',
  description:
    'Thank you for reaching out to Studio Blindfold. We have received your message and will get back to you shortly.',
  alternates: {
    canonical: 'https://studioblindfold.com/thank-you',
  },
};

export default function Page(props) {
  return <ThankYouPage {...props} />;
}
