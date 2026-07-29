'use client';

import React from 'react';
import dynamic from 'next/dynamic';

const FallingPillsServices = dynamic(() => import('./FallingPillsServices'), {
  ssr: false,
});

const ServicesSection = () => (
  <section
    id="services"
    className="section section-services"
    aria-label="Our Services — Brand Identity, Web Development, App Development &amp; More"
  >
    <h2 className="services-title anim-fade-up">Our Services</h2>
    <p style={{
      position: 'absolute', width: '1px', height: '1px', padding: '0',
      margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)',
      whiteSpace: 'nowrap', borderWidth: '0'
    }}>
      Studio Blindfold offers brand identity design, logo design, web design and development,
      mobile app development, book cover design, 2D and 3D animation, AI graphics, marketing,
      brand strategy, corporate design, and Web3 branding services for startups and tech companies
      across Silicon Valley, New York, Los Angeles, California, and Canada.
    </p>
    <FallingPillsServices />
  </section>
);

export default ServicesSection;
