import ThankYouPage from '../../src/components/ThankYouPage';
import { pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Thank You | Studio Blindfold',
  description:
    'Thank you for reaching out to Studio Blindfold. We have received your message and will get back to you shortly.',
  path: '/thank-you',
  robots: { index: false, follow: true },
});

export default function Page() {
  return <ThankYouPage />;
}
