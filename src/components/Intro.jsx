import React from 'react';

const Intro = () => {
  return (
    <section id="about" className="section section-intro">
      <div className="introContainer">
        <div className="daredevil-wrapper anim-fade-up">
          <p className="daredevil-text">WE'RE THE DAREDEVIL IN DESIGN</p>
          <img src="/assets/real/eye.avif" alt="Eye Icon" className="daredevil-icon" />
          <p className="catch-us-text">catch us</p>
        </div>

        <h2 className="intro-heading anim-fade-up">
          many brands look good<br />
          but don't feel right.
        </h2>
        <p className="intro-paragraph anim-fade-up">
          At Studio Blindfold, we don't just design—we expose.<br />
          We tear through the surface to reveal the raw, unfiltered soul of your brand.<br />
          Through web, identity, and content built on instinct,<br />
          we craft work that doesn't just look good—it feels dangerous.
        </p>
      </div>
    </section>
  );
};

export default Intro;
