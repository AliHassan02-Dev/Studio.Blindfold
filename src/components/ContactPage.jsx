import React, { useEffect } from 'react';
import ContactSection from './ContactSection';
import FooterSection from './FooterSection';
import useSEOMeta from '../hooks/useSEOMeta';

const ContactPage = ({ setLoaded }) => {
  useSEOMeta({
    title: 'Contact Studio Blindfold | Start a Brand Identity Design Project',
    description: 'Contact Studio Blindfold for brand identity design, logo systems, websites, app design, motion graphics, and launch assets for startups and digital businesses.',
    canonical: 'https://studioblindfold.com/contact',
  });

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
