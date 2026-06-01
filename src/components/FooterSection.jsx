import React from 'react';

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
        <div className="footer-col address-col anim-fade-up" itemScope itemType="https://schema.org/Organization">
          <meta itemProp="name" content="Studio Blindfold" />
          <a href="mailto:blindfold.studioz@gmail.com" itemProp="email">blindfold.studioz@gmail.com</a>
          <address itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
            <span itemProp="streetAddress">500 Terry Francine Street, 6th Floor</span><br />
            <span itemProp="addressLocality">San Francisco</span>,{' '}
            <span itemProp="addressRegion">CA</span>{' '}
            <span itemProp="postalCode">94158</span>,{' '}
            <span itemProp="addressCountry">US</span>
          </address>
        </div>
        <div className="footer-col links-col anim-fade-up">
          <div className="links-group">
            <a href="#">Privacy Policy</a>
            <a href="#">Accessibility Statement</a>
          </div>
          <div className="links-group">
            <a href="#">Terms &amp; Conditions</a>
            <a href="#" className="active-link">Refund Policy</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom anim-fade-up" style={{ textAlign: 'center', padding: '1.5rem 0 0.5rem', opacity: 0.4, fontSize: '0.75rem', letterSpacing: '0.1em' }}>
        <p>© {new Date().getFullYear()} Studio Blindfold. All rights reserved. Brand Identity · Web Development · App Development · Book Cover Design.</p>
      </div>
    </footer>
  );
};

export default FooterSection;
