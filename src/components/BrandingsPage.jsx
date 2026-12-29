'use client';

import React, { useEffect } from 'react';
import { useLayout } from '../context/LayoutContext';
import GallerySection from './GallerySection';
import { brandingData } from '../data/brandingData';
import { startAtTop } from '../utils/scroll';

const BrandingsPage = (props) => {
  const context = useLayout();
  const activeGalleryItem = props.activeGalleryItem ?? context.activeGalleryItem;
  const setActiveGalleryItem = props.setActiveGalleryItem ?? context.setActiveGalleryItem;
  const setIsGalleryHovered = props.setIsGalleryHovered ?? context.setIsGalleryHovered;

  useEffect(() => {
    startAtTop();
  }, []);

  return (
    <div style={{ paddingTop: '160px', minHeight: '100vh' }}>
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
