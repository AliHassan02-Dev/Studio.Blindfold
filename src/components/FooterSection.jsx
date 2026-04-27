import React from 'react';

const FooterSection = () => {
  return (
    <footer className="main-footer">
      <div className="footerContainer">
        <div className="footer-col newsletter-col anim-fade-up">
          <div className="footer-logo">
            <img src="/assets/real/HeroIco .png" alt="" /> blindfold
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
        <div className="footer-col address-col anim-fade-up">
          <a href="mailto:studio.blindfoldinfo@gmail.com">studio.blindfoldinfo@gmail.com</a>
          <p>500 Terry Francine Street,<br />6th Floor, San Francisco, CA 94158</p>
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
    </footer>
  );
};

export default FooterSection;
