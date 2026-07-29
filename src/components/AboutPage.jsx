'use client';

import React, { useEffect } from 'react';
import { useLayout } from '../context/LayoutContext';
import Intro from './Intro';
import FooterSection from './FooterSection';

const AboutPage = (props) => {
  const context = useLayout();
  const setLoaded = props.setLoaded ?? context.setLoaded;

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
