import { websitesData } from './websitesData';
import { brandingData } from './brandingData';
import { bookCoversData } from './bookCoversData';
import { videoAnimationsData } from './videoAnimationsData';

export const projectsData = [
  ...websitesData,
  ...brandingData,
  ...bookCoversData,
  ...videoAnimationsData
];

export const bookProjects = bookCoversData;
export const brandingLogoProjects = brandingData;
export const videoProjects = videoAnimationsData;
export const websiteProjectsOnly = websitesData;
