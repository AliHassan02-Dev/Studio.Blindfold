import ContactPage from '../../src/components/ContactPage';
import { pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Contact Studio Blindfold | Start a Creative or Digital Project',
  description:
    'Tell us about your branding, website, application, motion or publishing project. Request a quote from Studio Blindfold.',
  path: '/contact',
});

export default function Page() {
  return <ContactPage />;
}
