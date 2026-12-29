import Home from '../src/components/Home';
import { pageMetadata } from '../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Studio Blindfold | Independent Creative & Digital Studio',
  description:
    'Studio Blindfold is an independent creative and digital studio for ambitious businesses worldwide. We create brand identities, websites, apps, motion and publishing design.',
  path: '/',
});

export default function HomePage() {
  return <Home />;
}
