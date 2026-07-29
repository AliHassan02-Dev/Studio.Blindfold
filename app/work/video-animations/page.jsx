import VideoAnimationsPage from '../../../src/components/VideoAnimationsPage';

export const metadata = {
  title: 'Video Animation & Motion Graphics Portfolio | Studio Blindfold',
  description:
    "Browse Studio Blindfold's high-impact 2D & 3D video animations and motion graphics. Custom video assets built to elevate SaaS, Web3, and startup brands worldwide.",
  alternates: {
    canonical: 'https://studioblindfold.com/work/video-animations',
  },
};

export default function Page(props) {
  return <VideoAnimationsPage {...props} />;
}
