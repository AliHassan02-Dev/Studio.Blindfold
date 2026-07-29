'use client';

import dynamic from 'next/dynamic';

const ProjectDetails = dynamic(
  () => import('../../../src/components/ProjectDetails'),
  { ssr: false }
);

export default function ProjectClient(props) {
  return <ProjectDetails {...props} />;
}
