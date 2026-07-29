'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLayout } from '../context/LayoutContext';
import GallerySection from './GallerySection';
import { brandingData } from '../data/brandingData';

const LogosPage = (props) => {
  const context = useLayout();
  const activeGalleryItem = props.activeGalleryItem ?? context.activeGalleryItem;
  const setActiveGalleryItem = props.setActiveGalleryItem ?? context.setActiveGalleryItem;
  const setIsGalleryHovered = props.setIsGalleryHovered ?? context.setIsGalleryHovered;
  const setLoaded = props.setLoaded ?? context.setLoaded;

  const pathname = usePathname();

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
        projects={brandingData}
        titleLine1="logos /"
        titleLine2="brandings"
        isLogosPage={true}
      />
    </div>
  );
};

export default LogosPage;
