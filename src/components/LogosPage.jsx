import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import GallerySection from './GallerySection';
import { brandingData } from '../data/brandingData';
import useSEOMeta from '../hooks/useSEOMeta';

const LogosPage = ({ activeGalleryItem, setActiveGalleryItem, setIsGalleryHovered, setLoaded }) => {
  const { pathname } = useLocation();

  // Dynamic SEO meta based on the exact path requested
  let seoTitle = 'Logo Design & Brand Identity Portfolio | Studio Blindfold';
  let seoDesc = 'Explore Studio Blindfold\'s premium logo design and visual brand identity systems. Bespoke designs crafted for high-growth tech startups and SaaS companies in Silicon Valley, NY, LA, and Canada.';
  let canonicalUrl = 'https://studio-blindfold.com/work/logos';

  if (pathname.includes('/work/brandings')) {
    seoTitle = 'Brand Identity & Visual Design Portfolio | Studio Blindfold';
    seoDesc = 'Bespoke corporate branding and brand identity design services by Studio Blindfold. We construct iconic visual systems, brand strategy, guidelines, and assets for tech leaders.';
    canonicalUrl = 'https://studio-blindfold.com/work/brandings';
  } else if (pathname.includes('/work/logos-brandings')) {
    seoTitle = 'Logo Design & Brand Identity Systems Portfolio | Studio Blindfold';
    seoDesc = 'Discover the complete corporate design archive of Studio Blindfold. Handcrafted logos and comprehensive branding packages that help startups stand out in competitive global markets.';
    canonicalUrl = 'https://studio-blindfold.com/work/logos-brandings';
  }

  useSEOMeta({
    title: seoTitle,
    description: seoDesc,
    canonical: canonicalUrl,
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
        projects={brandingData}
        titleLine1="logos /"
        titleLine2="brandings"
        isLogosPage={true}
      />
    </div>
  );
};

export default LogosPage;
