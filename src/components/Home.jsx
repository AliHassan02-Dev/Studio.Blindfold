'use client';

import React from 'react';
import { useLayout } from '../context/LayoutContext';
import { websitesData } from '../data/websitesData';
import Intro from './Intro';
import GallerySection from './GallerySection';
import PillPlayground from './PillPlayground';
import ServicesSection from './ServicesSection';
import CircularBookCarousel from './CircularBookCarousel';
import SelectedWork from './SelectedWork';
import ContactSection from './ContactSection';
import FooterSection from './FooterSection';
import NewHero from './NewHero';

const Home = (props) => {
  const context = useLayout();
  const setLoaded = props.setLoaded ?? context.setLoaded;
  const activeGalleryItem = props.activeGalleryItem ?? context.activeGalleryItem;
  const setActiveGalleryItem = props.setActiveGalleryItem ?? context.setActiveGalleryItem;
  const setIsGalleryHovered = props.setIsGalleryHovered ?? context.setIsGalleryHovered;

  const homepageWebsites = websitesData.slice(0, 7);

  return (
    <div className="home">
      <NewHero setLoaded={setLoaded} />
      <Intro />
      <GallerySection
        activeGalleryItem={activeGalleryItem}
        setActiveGalleryItem={setActiveGalleryItem}
        setIsGalleryHovered={setIsGalleryHovered}
        projects={homepageWebsites}
        hint="Grab one and throw it."
      />
      <PillPlayground />
      <ServicesSection />
      <CircularBookCarousel />
      <SelectedWork />
      <ContactSection />
      <FooterSection />
    </div>
  );
};

export default Home;
