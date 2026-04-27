import React, { useEffect } from 'react';
import GallerySection from './GallerySection';
import { websitesData } from '../data/websitesData';

const WebsitesPage = ({ activeGalleryItem, setActiveGalleryItem, setIsGalleryHovered, setLoaded }) => {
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
