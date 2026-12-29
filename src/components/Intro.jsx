'use client';

import React from 'react';
import CatchUs from './CatchUs';
import CrookedLine from './CrookedLine';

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
      aria-label="About Studio Blindfold — Independent Creative & Digital Studio"
    >
      <div className="introContainer">

        {isPage && <h1 style={srOnly}>About Studio Blindfold — Independent Creative &amp; Digital Studio</h1>}

        <div className="daredevil-wrapper anim-fade-up">
          <p className="daredevil-text">WE'RE THE DAREDEVIL IN DESIGN</p>
          <CatchUs />
        </div>

        <h2 className="intro-heading anim-fade-up">
          many brands look good<br />
          <CrookedLine>{"but don't feel right."}</CrookedLine>
        </h2>
        <p className="intro-paragraph anim-fade-up">
          {isPage ? (
            <>Studio Blindfold is an independent creative and digital studio led by Faham Hassan.<br />
              Based in Karachi, Pakistan, we work with ambitious businesses internationally.<br />
              Our team brings creative direction, full-stack development and motion production together, from the first idea to the finished experience.</>
          ) : (
            <>At Studio Blindfold, we don't just design—we expose.<br />
              From identity to digital experiences and motion, we turn ambitious ideas into bold realities.<br />
              We work with emerging brands, established businesses and creative partners worldwide.</>
          )}
        </p>
      </div>
    </section>
  );
};

export default Intro;
