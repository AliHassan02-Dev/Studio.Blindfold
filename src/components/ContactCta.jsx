import React from 'react';
import Link from 'next/link';
import { contactHref, whatsAppUrl } from '../utils/contact';

// Closing band for portfolio and project pages, so every page ends with a way to get in touch.
const ContactCta = ({ title = 'Like what you see?', service, projectName, whatsAppMessage }) => {
  const message = projectName
    ? `Hi! I saw your ${projectName} project and I'd love to discuss something similar 👋`
    : whatsAppMessage;

  return (
    <section className="contact-cta" aria-label="Start a project">
      <h2 className="contact-cta__title">{title}</h2>
      <p className="contact-cta__text">
        Tell us what you have in mind. We typically reply within 24–48 hours.
      </p>
      <div className="contact-cta__actions">
        <Link href={contactHref(service)} className="ty-btn ty-btn--primary" data-cta="page-end">
          Start a project
        </Link>
        <a
          href={whatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="ty-btn ty-btn--ghost"
          data-cta="page-end"
        >
          WhatsApp us
        </a>
      </div>
    </section>
  );
};

export default ContactCta;
