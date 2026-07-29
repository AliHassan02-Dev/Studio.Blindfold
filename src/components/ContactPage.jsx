'use client';

import React, { useEffect } from 'react';
import { useLayout } from '../context/LayoutContext';
import ContactSection from './ContactSection';
import FooterSection from './FooterSection';

const ContactPage = (props) => {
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
      <ContactSection isPage />
      <FooterSection />
    </>
  );
};

export default ContactPage;
