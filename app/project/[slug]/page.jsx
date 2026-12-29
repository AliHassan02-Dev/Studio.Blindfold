import { notFound } from 'next/navigation';
import CaseStudy from '../../../src/components/CaseStudy';
import JsonLd from '../../../src/components/JsonLd';
import ProjectDetails from '../../../src/components/ProjectDetails';
import { caseStudies, nextCaseStudy } from '../../../src/data/caseStudies';
import { projectsData } from '../../../src/data/projectsData';
import { pageMetadata, projectSchema, projectShareImage } from '../../../src/utils/seo';

// Projects with a longer story are described by its summary, the others by their own description
const getProject = async (params) => {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug) ?? notFound();
  const study = caseStudies[slug];
  return { study, project: study ? { ...project, projectDescription: study.summary } : project };
};

export async function generateMetadata({ params }) {
  const { project, study } = await getProject(params);
  return pageMetadata({
    title: `${project.projectName} | ${study ? 'Case Study' : `${project.service} Portfolio`} — Studio Blindfold`,
    description: `${project.projectName} — ${project.projectDescription}`,
    path: `/project/${project.slug}`,
    image: projectShareImage(project),
    imageAlt: project.projectName,
  });
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export default async function Page({ params }) {
  const { project, study } = await getProject(params);
  return (
    <>
      <JsonLd data={projectSchema(project)} />
      {study ? <CaseStudy project={project} study={study} next={nextCaseStudy(project.slug)} /> : <ProjectDetails slug={project.slug} />}
    </>
  );
}
