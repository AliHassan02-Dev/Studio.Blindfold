'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLayout } from '../context/LayoutContext';
import GallerySection from './GallerySection';
import ContactCta from './ContactCta';
import FooterSection from './FooterSection';
import { brandingData } from '../data/brandingData';
import { startAtTop } from '../utils/scroll';
import './WorkPages.css';

const LogosPage = (props) => {
  const context = useLayout();
  const activeGalleryItem = props.activeGalleryItem ?? context.activeGalleryItem;
  const setActiveGalleryItem = props.setActiveGalleryItem ?? context.setActiveGalleryItem;
  const setIsGalleryHovered = props.setIsGalleryHovered ?? context.setIsGalleryHovered;
  const setLoaded = props.setLoaded ?? context.setLoaded;

  const pathname = usePathname();

  useEffect(() => {
    startAtTop();
    if (setLoaded) setLoaded(true);
  }, [setLoaded]);

  return (
    <div className="work-page">
      <GallerySection
        activeGalleryItem={activeGalleryItem}
        setActiveGalleryItem={setActiveGalleryItem}
        setIsGalleryHovered={setIsGalleryHovered}
        projects={brandingData}
        titleLine1="logos /"
        titleLine2="brandings"
        isLogosPage={true}
        titleTag="h1"
      />
      <ContactCta title="Want a brand that stands out?" service="branding" />
      <FooterSection />
    </div>
  );
};

export default LogosPage;
