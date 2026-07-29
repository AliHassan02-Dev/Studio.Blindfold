'use client';

import React from 'react';

// Visually hidden utility — invisible to users, fully readable by search engines & screen readers
const srOnly = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: '0',
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0,0,0,0)',
  whiteSpace: 'nowrap',
  borderWidth: '0',
};

const Intro = ({ isPage = false }) => {
  return (
    <section
      id="about"
      className={`section section-intro ${isPage ? 'section-page' : ''}`}
      aria-label="About Studio Blindfold — Brand Identity and Creative Agency"
    >
      <div className="introContainer">

        {/* Visually hidden H1 — primary SEO keyword signal for Google */}
        <h1 style={srOnly}>
          Studio Blindfold — Brand Identity Design Agency | Web Development, App Development &amp; Book Cover Design | Silicon Valley, New York, Los Angeles &amp; Canada
        </h1>

        <div className="daredevil-wrapper anim-fade-up">
          <p className="daredevil-text">WE'RE THE DAREDEVIL IN DESIGN</p>
          <img src="/assets/real/eye.avif" alt="Studio Blindfold creative eye icon — branding and design agency" className="daredevil-icon" />
          <p className="catch-us-text">catch us</p>
        </div>

        <h2 className="intro-heading anim-fade-up">
          many brands look good<br />
          but don't feel right.
        </h2>
        <p className="intro-paragraph anim-fade-up">
          At Studio Blindfold, we don't just design—we expose.<br />
          We tear through the surface to reveal the raw, unfiltered soul of your brand.<br />
          Through brand identity design, web development, app development, and content built on instinct,<br />
          we craft work for startups and tech companies that doesn't just look good—it feels dangerous.
        </p>
      </div>
    </section>
  );
};

export default Intro;
