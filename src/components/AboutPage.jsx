import React, { useEffect } from 'react';
import Intro from './Intro';
import FooterSection from './FooterSection';
import useSEOMeta from '../hooks/useSEOMeta';

const AboutPage = ({ setLoaded }) => {
  useSEOMeta({
    title: 'About Studio Blindfold | Brand Identity Design Agency',
    description: 'Learn about Studio Blindfold, a brand identity design agency creating visual identity systems, websites, app design, motion, and launch assets for startups and digital businesses.',
    canonical: 'https://studioblindfold.com/about',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (setLoaded) {
      setLoaded(true);
    }
  }, [setLoaded]);

  return (
    <>
      <Intro isPage />
      <FooterSection />
    </>
  );
};

export default AboutPage;
