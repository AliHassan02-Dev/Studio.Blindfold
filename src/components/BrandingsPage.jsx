import React, { useEffect } from 'react';
import GallerySection from './GallerySection';
import { brandingData } from '../data/brandingData';

const BrandingsPage = ({ activeGalleryItem, setActiveGalleryItem, setIsGalleryHovered }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ paddingTop: '160px', minHeight: '100vh', backgroundColor: 'var(--bg-color)' }}>
      <GallerySection
        activeGalleryItem={activeGalleryItem}
        setActiveGalleryItem={setActiveGalleryItem}
        setIsGalleryHovered={setIsGalleryHovered}
        projects={brandingData}
        titleLine1="brandings"
        titleLine2="gallery"
        isLogosPage={true}
      />
    </div>
  );
};

export default BrandingsPage;
