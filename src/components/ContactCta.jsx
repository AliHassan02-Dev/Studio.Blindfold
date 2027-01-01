import React from 'react';
import Link from 'next/link';
import { contactHref } from '../utils/contact';

// Closing band for portfolio and project pages, so every page ends with a way to get in touch.
const ContactCta = ({ title = 'Like what you see?', service }) => {
  return (
    <section className="contact-cta" aria-label="Start a project">
      <h2 className="contact-cta__title">{title}</h2>
      <p className="contact-cta__text">
        Tell us what you have in mind, who it’s for and what you want it to do.
      </p>
      <div className="contact-cta__actions">
        <Link href={contactHref(service)} className="ty-btn ty-btn--primary" data-cta="page-end">
          Start a project
        </Link>
      </div>
    </section>
  );
};

export default ContactCta;
