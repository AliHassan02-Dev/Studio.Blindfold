import React from 'react';
import Intro from './Intro';
import GallerySection from './GallerySection';
import ServicesSection from './ServicesSection';
import CircularBookCarousel from './CircularBookCarousel';
import Testimonials from './Testimonials';
import ContactSection from './ContactSection';
import FooterSection from './FooterSection';
import NewHero from './NewHero';

const Home = ({ setLoaded, activeGalleryItem, setActiveGalleryItem, setIsGalleryHovered }) => {
  return (
    <>
      <NewHero setLoaded={setLoaded} />
      <Intro />
      <GallerySection
        activeGalleryItem={activeGalleryItem}
        setActiveGalleryItem={setActiveGalleryItem}
        setIsGalleryHovered={setIsGalleryHovered}
      />
      <ServicesSection />
      <CircularBookCarousel />
      <Testimonials />
      <ContactSection />
      <FooterSection />
    </>
  );
};

export default Home;
