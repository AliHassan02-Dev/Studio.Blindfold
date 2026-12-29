import VideoAnimationsPage from '../../../src/components/VideoAnimationsPage';
import { pageMetadata } from '../../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Video Animation & Motion Graphics Portfolio | Studio Blindfold',
  description:
    "Browse Studio Blindfold's high-impact 2D & 3D video animations and motion graphics. Custom video assets built to elevate SaaS, Web3, and startup brands worldwide.",
  path: '/work/video-animations',
});

export default function Page() {
  return <VideoAnimationsPage />;
}
