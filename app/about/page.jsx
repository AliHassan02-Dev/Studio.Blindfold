import AboutPage from '../../src/components/AboutPage';
import { pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'About Studio Blindfold | Independent Creative & Digital Studio',
  description:
    'Meet the founder-led Studio Blindfold team in Karachi, Pakistan, bringing creative direction, full-stack development and motion production together for businesses worldwide.',
  path: '/about',
});

export default function Page() {
  return <AboutPage />;
}
