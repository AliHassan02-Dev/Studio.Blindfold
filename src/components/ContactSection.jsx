import React from 'react';

const ContactSection = () => {
  return (
    <section id="contact" className="section section-form">
      <div className="formContainer">
        <h2 className="form-title anim-fade-up">
          dare to <span className="italic-serif">shoot us</span>{' '}
          <span className="accent-color-text">&rarr;</span>
        </h2>
        <div className="form-container anim-fade-up">
          <h3>Get a Price Quote</h3>
          <form className="quote-form">
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input type="text" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" placeholder="email@address.com" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input type="text" placeholder="+1..." />
              </div>
              <div className="form-group">
                <label>Company</label>
                <input type="text" placeholder="Your Company" />
              </div>
            </div>
            <div className="form-group full-width">
              <label>Service you are interested *</label>
              <input type="text" placeholder="e.g. Web Design, Branding" />
            </div>
            <button className="submit-btn" type="button">REQUEST A QUOTE</button>
          </form>
        </div>
        <div className="vigilante-brand anim-fade-up">
          <img src="/assets/real/Vigilante.avif" alt="Vigilante Brand" />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
