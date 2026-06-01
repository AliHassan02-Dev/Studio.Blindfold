import React, { useEffect } from 'react';
import GallerySection from './GallerySection';
import { websitesData } from '../data/websitesData';
import useSEOMeta from '../hooks/useSEOMeta';

const WebsitesPage = ({ activeGalleryItem, setActiveGalleryItem, setIsGalleryHovered, setLoaded }) => {
  useSEOMeta({
    title: 'Web Design & Development Portfolio | Studio Blindfold — Custom Websites for Startups',
    description: 'Explore Studio Blindfold\'s web design and development portfolio. We build custom, conversion-focused websites for startups and tech companies across Silicon Valley, New York, Los Angeles, and Canada.',
    canonical: 'https://studio-blindfold.com/work/websites',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (setLoaded) setLoaded(true);
  }, [setLoaded]);


  return (
    <div style={{ paddingTop: '160px', minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}>
      <GallerySection 
        activeGalleryItem={activeGalleryItem}
        setActiveGalleryItem={setActiveGalleryItem}
        setIsGalleryHovered={setIsGalleryHovered}
        projects={websitesData}
      />
    </div>
  );
};

export default WebsitesPage;
