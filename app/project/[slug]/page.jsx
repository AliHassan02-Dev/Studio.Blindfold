import ProjectClient from './ProjectClient';
import { projectsData } from '../../../src/data/projectsData';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) {
    return {
      title: 'Project Not Found | Studio Blindfold',
      description: 'Project not found.',
    };
  }
  return {
    title: `${project.projectName} | ${project.service} Portfolio — Studio Blindfold`,
    description: `${project.projectName} — ${project.projectDescription} Strategic design and development by Studio Blindfold.`,
    alternates: {
      canonical: `/project/${project.slug}`,
    },
  };
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function Page({ params, ...props }) {
  const resolvedParams = await params;
  return <ProjectClient slug={resolvedParams?.slug} {...props} />;
}
