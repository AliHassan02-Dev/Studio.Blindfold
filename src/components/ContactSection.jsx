import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const SERVICE_ID  = 'service_f9tt0v9';
const TEMPLATE_ID = 'template_vsf0lnp';   // updated template ID
const PUBLIC_KEY  = 'MsWLGKJhQrCnjUHj6';

const INIT_FORM = {
  firstName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
};

const ContactSection = ({ isPage = false }) => {
  const formRef = useRef(null);
  const [fields, setFields] = useState(INIT_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const validate = () => {
    const e = {};
    if (!fields.firstName.trim()) e.firstName = 'First name is required';
    if (!fields.email.trim()) {
      e.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      e.email = 'Enter a valid email';
    }
    if (!fields.service.trim()) e.service = 'Please tell us what service you need';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setStatus('sending');

    // Build the template variables to match EmailJS template exactly:
    // {{name}}    → sender's name (From Name field)
    // {{title}}   → subject suffix  e.g. "Quote Request – Web Design"
    // {{message}} → full message body
    // {{email}}   → reply-to address
    const templateParams = {
      name:    fields.firstName,
      title:   `Quote Request – ${fields.service}`,
      email:   fields.email,
      message: `Name: ${fields.firstName}\nEmail: ${fields.email}\nPhone: ${fields.phone || 'N/A'}\nCompany: ${fields.company || 'N/A'}\nService: ${fields.service}`,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
        publicKey: PUBLIC_KEY,
      });
      setStatus('success');
      setFields(INIT_FORM);
      setErrors({});
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className={`section section-form ${isPage ? 'section-page' : ''}`}>
      <div className="formContainer">
        <h2 className="form-title anim-fade-up">
          dare to <span className="italic-serif">shoot us</span>{' '}
          <span className="accent-color-text">&rarr;</span>
        </h2>
        <div className="form-container anim-fade-up">
          <h3>Get a Price Quote</h3>

          {/* ── Toast Notifications ── */}
          {status === 'success' && (
            <div className="form-toast form-toast--success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
              <span>Message sent! We'll get back to you soon 🎉</span>
            </div>
          )}
          {status === 'error' && (
            <div className="form-toast form-toast--error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 8v4m0 4h.01"/>
              </svg>
              <span>Something went wrong. Please try again or WhatsApp us.</span>
            </div>
          )}

          <form className="quote-form" ref={formRef} onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label>First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  placeholder="Your Name"
                  value={fields.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? 'input-error' : ''}
                />
                {errors.firstName && <span className="field-error">{errors.firstName}</span>}
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="email@address.com"
                  value={fields.email}
                  onChange={handleChange}
                  className={errors.email ? 'input-error' : ''}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="+1..."
                  value={fields.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Company</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Your Company"
                  value={fields.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group full-width">
              <label>Service you are interested *</label>
              <input
                type="text"
                name="service"
                placeholder="e.g. Web Design, Branding"
                value={fields.service}
                onChange={handleChange}
                className={errors.service ? 'input-error' : ''}
              />
              {errors.service && <span className="field-error">{errors.service}</span>}
            </div>

            <button
              className={`submit-btn ${status === 'sending' ? 'submit-btn--loading' : ''}`}
              type="submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? (
                <>
                  <span className="btn-spinner" />
                  SENDING…
                </>
              ) : (
                'REQUEST A QUOTE'
              )}
            </button>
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
