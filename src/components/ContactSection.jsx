'use client';

import React, { useState, useRef, useId, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { useRouter } from 'next/navigation';
import { SERVICES, markEnquirySent, whatsAppUrl } from '../utils/contact';
import { track } from '../utils/track';
import PaintShots from './PaintShots';
import StudioClock from './StudioClock';

const SERVICE_ID  = 'service_f9tt0v9';
const TEMPLATE_ID = 'template_vsf0lnp';   // updated template ID
const PUBLIC_KEY  = 'MsWLGKJhQrCnjUHj6';

const INIT_FORM = {
  firstName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  timeline: '',
  projectBrief: '',
};

const ContactSection = ({ isPage = false }) => {
  const TitleTag = isPage ? 'h1' : 'h2';
  const formRef = useRef(null);
  const uid = useId();
  const router = useRouter();
  const [fields, setFields] = useState(INIT_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error

  // Links from the portfolio pre-select the service, e.g. /contact?service=website
  useEffect(() => {
    const service = SERVICES[new URLSearchParams(window.location.search).get('service')];
    if (service) setFields((prev) => ({ ...prev, service: prev.service || service }));
  }, []);

  const validate = () => {
    const e = {};
    if (!fields.firstName.trim()) e.firstName = 'Please enter your name';
    if (!fields.email.trim()) {
      e.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      e.email = 'Enter a valid email';
    }
    if (!fields.service.trim()) e.service = 'Please choose what you need';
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
      // Take the visitor to the first problem: on phones it is usually off-screen.
      const firstInvalid = formRef.current?.elements[Object.keys(errs)[0]];
      firstInvalid?.focus({ preventScroll: true });
      firstInvalid?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      track('form_error', { fields: Object.keys(errs).join(',') });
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
      message: `Name: ${fields.firstName}\nEmail: ${fields.email}\nPhone: ${fields.phone || 'N/A'}\nCompany: ${fields.company || 'N/A'}\nService: ${fields.service}\nBudget (USD): ${fields.budget || 'Not specified'}\nTimeline: ${fields.timeline || 'Not specified'}\nProject brief: ${fields.projectBrief || 'Not specified'}`,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
        publicKey: PUBLIC_KEY,
      });
      // GA4's standard event name for a new lead. No personal details are included.
      track('generate_lead', {
        method: 'contact_form',
        service: fields.service,
        budget: fields.budget || 'Not specified',
      });
      setFields(INIT_FORM);
      setErrors({});
      markEnquirySent();
      // Redirect to the dedicated Thank You page
      router.push('/thank-you');
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      track('form_send_failed');
    }
  };

  const errorProps = (name) => ({
    className: errors[name] ? 'input-error' : '',
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${uid}-${name}-error` : undefined,
  });

  const errorMessage = (name) =>
    errors[name] && (
      <span className="field-error" id={`${uid}-${name}-error`} role="alert">
        {errors[name]}
      </span>
    );

  // If sending fails, the visitor can carry on in WhatsApp without retyping anything.
  const whatsAppFallback = whatsAppUrl(
    [
      `Hi! I'm ${fields.firstName || 'interested in a project'}.`,
      fields.service && `I need: ${fields.service}`,
      fields.budget && `Budget (USD): ${fields.budget}`,
      fields.timeline && `Timeline: ${fields.timeline}`,
      fields.projectBrief,
    ]
      .filter(Boolean)
      .join('\n')
  );

  return (
    <section id="contact" className={`section section-form ${isPage ? 'section-page' : ''}`}>
      <PaintShots />
      <div className="formContainer">
        <TitleTag className="form-title anim-fade-up">
          dare to <span className="italic-serif">shoot us</span>{' '}
          <span className="accent-color-text">&rarr;</span>
        </TitleTag>
        {isPage && (
          <address className="contact-direct anim-fade-up">
            <a href="mailto:blindfold.studioz@gmail.com">blindfold.studioz@gmail.com</a>
            <a href={whatsAppUrl()} target="_blank" rel="noopener noreferrer" data-cta="contact-page">WhatsApp +92 346 3308679</a>
            <StudioClock className="contact-direct__clock" />
          </address>
        )}
        <div className="form-container anim-fade-up">
          <h3>Tell us about your project</h3>

          <form className="quote-form" ref={formRef} onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor={`${uid}-firstName`}>Name *</label>
                <input
                  type="text"
                  id={`${uid}-firstName`} name="firstName"
                  placeholder="Your Name"
                  autoComplete="name"
                  value={fields.firstName}
                  onChange={handleChange}
                  required
                  {...errorProps('firstName')}
                />
                {errorMessage('firstName')}
              </div>
              <div className="form-group">
                <label htmlFor={`${uid}-email`}>Email *</label>
                <input
                  type="email"
                  id={`${uid}-email`} name="email"
                  placeholder="email@address.com"
                  autoComplete="email"
                  value={fields.email}
                  onChange={handleChange}
                  required
                  {...errorProps('email')}
                />
                {errorMessage('email')}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor={`${uid}-phone`}>Phone / WhatsApp</label>
                <input
                  type="tel"
                  id={`${uid}-phone`} name="phone"
                  placeholder="+1..."
                  autoComplete="tel"
                  value={fields.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor={`${uid}-company`}>Company</label>
                <input
                  type="text"
                  id={`${uid}-company`} name="company"
                  placeholder="Your Company"
                  autoComplete="organization"
                  value={fields.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor={`${uid}-service`}>What do you need? *</label>
              <select
                id={`${uid}-service`} name="service"
                value={fields.service}
                onChange={handleChange}
                required
                {...errorProps('service')}
              >
                <option value="">Choose a service</option>
                {Object.entries(SERVICES).map(([key, label]) => (
                  <option key={key} value={label}>{label}</option>
                ))}
              </select>
              {errorMessage('service')}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor={`${uid}-budget`}>Estimated budget (USD)</label>
                <select id={`${uid}-budget`} name="budget" value={fields.budget} onChange={handleChange}>
                  <option value="">Select a range (optional)</option>
                  <option value="Under $500">Under $500</option>
                  <option value="$500–$1,000">$500–$1,000</option>
                  <option value="$1,000–$2,500">$1,000–$2,500</option>
                  <option value="$2,500–$5,000">$2,500–$5,000</option>
                  <option value="$5,000+">$5,000+</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor={`${uid}-timeline`}>Preferred timeline</label>
                <input id={`${uid}-timeline`} name="timeline" type="text" placeholder="e.g. Within 4 weeks" value={fields.timeline} onChange={handleChange} maxLength={120} />
              </div>
            </div>
            <div className="form-group full-width">
              <label htmlFor={`${uid}-projectBrief`}>Project brief</label>
              <textarea id={`${uid}-projectBrief`} name="projectBrief" rows={3} maxLength={1500} placeholder="What are you looking to create?" value={fields.projectBrief} onChange={handleChange} />
            </div>

            {status === 'error' && (
              <div className="form-toast form-toast--error" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 8v4m0 4h.01"/>
                </svg>
                <span>
                  Your message didn&apos;t send, but nothing you typed is lost. Try again, or{' '}
                  <a href={whatsAppFallback} target="_blank" rel="noopener noreferrer">send it on WhatsApp</a>.
                </span>
              </div>
            )}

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
            <p className="form-note">We typically reply within 24–48 hours.</p>
          </form>
        </div>

        <div className="vigilante-brand anim-fade-up">
          <img src="/assets/real/Vigilante.avif" alt="Vigilante Brand" loading="lazy" />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
