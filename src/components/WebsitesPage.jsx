'use client';

import React, { useEffect } from 'react';
import { useLayout } from '../context/LayoutContext';
import GallerySection from './GallerySection';
import { websitesData } from '../data/websitesData';

const WebsitesPage = (props) => {
  const context = useLayout();
  const activeGalleryItem = props.activeGalleryItem ?? context.activeGalleryItem;
  const setActiveGalleryItem = props.setActiveGalleryItem ?? context.setActiveGalleryItem;
  const setIsGalleryHovered = props.setIsGalleryHovered ?? context.setIsGalleryHovered;
  const setLoaded = props.setLoaded ?? context.setLoaded;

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
