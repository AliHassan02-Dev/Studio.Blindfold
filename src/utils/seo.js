import { QUESTIONS, TRAILERS } from '../data/authorsData';
import { servicePages, servicePath, studioQuestions } from '../data/servicePages';
import { videoPoster } from './media';

export const SITE_URL = 'https://studioblindfold.com';
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const SITE_NAME = 'Studio Blindfold';
const SHARE_SIZE = { width: 1200, height: 630 };
const DEFAULT_SHARE_IMAGE = '/assets/share/studio-blindfold.jpg';

const absolute = (path) => new URL(path, SITE_URL).href;
export const WEBSITE_ID = SITE_URL + '/#website';

// Search and link-preview settings for a page. Every page needs its own `path`,
// so search engines and shared links point at that page and not at the homepage.
export const pageMetadata = ({ title, description, path, image = DEFAULT_SHARE_IMAGE, imageAlt = SITE_NAME, ...rest }) => {
  const url = absolute(path);
  const shareImage = { url: absolute(image), alt: imageAlt, ...SHARE_SIZE };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US', url, title, description, images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
    ...rest,
  };
};

// The portfolio page each kind of project belongs to (same names as the Work menu).
const WORK_PAGES = {
  'Website Development': { path: '/work/websites', name: 'Web & Apps' },
  'Website Design': { path: '/work/websites', name: 'Web & Apps' },
  'Branding / Logo': { path: '/work/logos-brandings', name: 'Logo/Branding' },
  'Book Design': { path: '/work/book-covers', name: 'Book Design & Publishing' },
  'Video Animation': { path: '/work/video-animations', name: '2D-3D Video Animations' },
};

// Preview image for a project link. Videos use a still frame; the rest are made
// by `npm run share-images`.
export const projectShareImage = (project) =>
  videoPoster(project, 1200)?.replace('q_auto,f_auto', 'h_630,c_pad,b_black,q_auto,f_jpg') ??
  project.shareImage ??
  `/assets/share/projects/${project.slug}.jpg`;

// Facts about a project for search engines. Everything here is also shown on the page.
export const projectSchema = (project) => {
  const url = absolute(`/project/${project.slug}`);
  const workPage = WORK_PAGES[project.service];
  const trail = [{ name: 'Home', path: '/' }, workPage, { name: project.projectName, path: `/project/${project.slug}` }].filter(Boolean);
  const poster = videoPoster(project, 1280);
  const duration = TRAILERS.find(item => item.slug === project.slug)?.seconds;
  // Cloudinary version timestamps are not verified publication dates. Do not invent uploadDate.
  const video = poster ? {
    '@type': 'VideoObject', '@id': url + '#video', name: project.projectName,
    description: project.projectDescription, thumbnailUrl: absolute(poster),
    contentUrl: project.projectImage.V1, url, creator: { '@id': ORGANIZATION_ID },
    ...(duration ? { duration: 'PT' + duration + 'S' } : {}),
  } : null;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url + '#webpage', url, name: project.projectName, description: project.projectDescription, isPartOf: { '@id': WEBSITE_ID }, mainEntity: { '@id': url + '#project' } },
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        url,
        name: project.projectName,
        description: project.projectDescription,
        genre: project.service,
        image: absolute(projectShareImage(project)),
        creator: { '@id': ORGANIZATION_ID },
        ...(video ? { video: { '@id': video['@id'] } } : {}),
      },
      ...(video ? [video] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map(({ name, path }, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item: absolute(path),
        })),
      },
    ],
  };
};

// Facts about the services on the /authors page, plus its questions and answers.
export const authorsSchema = ({ title, description }) => {
  const url = absolute('/authors');
  const service = (name, detail) => ({
    '@type': 'Service',
    name,
    serviceType: name,
    description: detail,
    url,
    provider: { '@id': ORGANIZATION_ID },
    audience: { '@type': 'Audience', audienceType: 'Authors and publishers' },
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: title, description },
      service('Book cover design', 'Front covers and full print jackets: front, spine and back.'),
      service('Book trailers', 'Short films for books, 20 to 70 seconds long.'),
      {
        '@type': 'FAQPage',
        mainEntity: QUESTIONS.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
};

const faq = (questions, url) => ({
  '@type': 'FAQPage', '@id': url + '#faq', url,
  mainEntity: questions.map(([name,text]) => ({
    '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
  })),
});
const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name,path],i) => ({
    '@type': 'ListItem', position: i + 1, name, item: absolute(path),
  })),
});
export const serviceSchema = (service) => {
  const path = servicePath(service.slug);
  const url = absolute(path);
  return {'@context':'https://schema.org','@graph':[
    {'@type':'WebPage','@id':url+'#webpage',url,name:service.name,description:service.description,isPartOf:{'@id':WEBSITE_ID},mainEntity:{'@id':url+'#service'}},
    {'@type':'Service','@id':url+'#service',name:service.name,serviceType:service.name,description:service.description,url,provider:{'@id':ORGANIZATION_ID},areaServed:'Worldwide'},
    faq(service.questions,url),
    breadcrumb([['Home','/'],['Services','/services'],[service.name,path]]),
  ]};
};
export const serviceDirectorySchema = ({title,description}) => {
  const url = absolute('/services');
  return {'@context':'https://schema.org','@graph':[
    {'@type':'CollectionPage','@id':url+'#webpage',url,name:title,description,isPartOf:{'@id':WEBSITE_ID},mainEntity:{'@id':url+'#catalog'}},
    {'@type':'OfferCatalog','@id':url+'#catalog',name:'Studio Blindfold services',itemListElement:servicePages.map(s=>({'@type':'Offer',itemOffered:{'@type':'Service','@id':absolute(servicePath(s.slug))+'#service',name:s.name,url:absolute(servicePath(s.slug)),provider:{'@id':ORGANIZATION_ID}}}))},
    faq(studioQuestions,url),
    breadcrumb([['Home','/'],['Services','/services']]),
  ]};
};
