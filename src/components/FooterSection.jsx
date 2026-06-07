import React from 'react';
import { Link } from 'react-router-dom';

const FooterSection = () => {
  return (
    <footer className="main-footer">
      <div className="footerContainer">
        <div className="footer-col newsletter-col anim-fade-up">
          <div className="footer-logo">
            <img src="/assets/real/HeroIco .png" alt="Studio Blindfold icon — brand identity and creative agency" />
          </div>
          <div className="unlock-text">
            <span>Unlock Your Potential</span>
            <span>Email *</span>
          </div>
          <div className="checkbox-wrap">
            <input type="checkbox" />
            <span>Yes, subscribe me to your newsletter.*</span>
          </div>
        </div>
        <div className="footer-col contact-col anim-fade-up" itemScope itemType="https://schema.org/Organization">
          <meta itemProp="name" content="Studio Blindfold" />
          <a href="mailto:blindfold.studioz@gmail.com" itemProp="email">blindfold.studioz@gmail.com</a>
          <a href="tel:+923140341251" itemProp="telephone">+92 314 0341251</a>
        </div>
        <div className="footer-col links-col anim-fade-up">
          <div className="links-group">
            <Link to="/brand-identity-design">Brand Identity Design</Link>
            <Link to="/work/logos-brandings">Logo &amp; Branding Work</Link>
          </div>
          <div className="links-group">
            <Link to="/work/websites">Web Design Work</Link>
            <Link to="/contact" className="active-link">Start a Project</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom anim-fade-up">
        <p>© {new Date().getFullYear()} Studio Blindfold. All rights reserved. Brand Identity Design · Web Development · App Development · Book Cover Design.</p>
      </div>
    </footer>
  );
};

export default FooterSection;
